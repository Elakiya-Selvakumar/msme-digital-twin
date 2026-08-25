import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Machine,
  AlertNotification,
  DecisionRecord,
  RiskLevel,
  SolutionOption
} from '../types';
import { initialMachines } from '../data/mockMachines';
import { initialAlerts, initialDecisionHistory } from '../data/mockAlerts';
import { generateDualSolutions, calculateMachineHealth } from '../utils/aiRecommendation';
import { soundSynth } from '../utils/audioSynth';

interface MachineContextType {
  machines: Machine[];
  alerts: AlertNotification[];
  decisions: DecisionRecord[];
  selectedMachineId: string;
  setSelectedMachineId: (id: string) => void;
  selectedMachine: Machine | undefined;
  isSimulating: boolean;
  setIsSimulating: (sim: boolean) => void;
  updateMachineTelemetry: (
    machineId: string,
    updates: Partial<{
      temperature: number;
      vibration: number;
      rpm: number;
      loadPercentage: number;
      currentDraw: number;
    }>
  ) => void;
  applyPresetScenario: (scenario: 'normal' | 'cnc_overheat' | 'hydraulic_vibration' | 'injection_drift') => void;
  resetAllToNormal: () => void;
  acknowledgeAlert: (alertId: string) => void;
  resolveAlert: (alertId: string) => void;
  executeDecision: (
    machineId: string,
    option: SolutionOption,
    executedBy: string,
    role: string,
    notes?: string
  ) => void;
  activeHighRiskCount: number;
  activeWarningCount: number;
  healthyCount: number;
  fleetHealthScore: number;
  totalLossPreventedINR: number;
}

const MachineContext = createContext<MachineContextType | undefined>(undefined);

export const MachineProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [machines, setMachines] = useState<Machine[]>(initialMachines);
  const [alerts, setAlerts] = useState<AlertNotification[]>(initialAlerts);
  const [decisions, setDecisions] = useState<DecisionRecord[]>(initialDecisionHistory);
  const [selectedMachineId, setSelectedMachineId] = useState<string>('M-01');
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  const prevCriticalCountRef = useRef<number>(
    initialAlerts.filter(a => !a.resolved && (a.riskLevel === 'Critical' || a.riskLevel === 'High Risk')).length
  );

  const selectedMachine = machines.find(m => m.id === selectedMachineId) || machines[0];

  // Helper to re-evaluate machine health and generate Dual AI solutions
  const evaluateMachineState = useCallback((machine: Machine, alternatePool: Machine[]): Machine => {
    const { healthScore, status, condition } = calculateMachineHealth(
      machine.temperature,
      machine.tempThreshold,
      machine.vibration,
      machine.vibrationThreshold
    );

    let failurePrediction = 'Normal Operating Parameters';
    let failureProbability = Math.max(3, 100 - healthScore);
    let estimatedTimeToFailureHours = 1200;
    let urgency: 'Low' | 'Medium' | 'High' | 'Immediate' = 'Low';

    if (status === 'Critical') {
      failurePrediction = `Critical Alarm – Severe ${machine.vibration > machine.vibrationThreshold ? 'Harmonic Vibration Seizure' : 'Thermal Spindle Burnout'}`;
      estimatedTimeToFailureHours = Number((Math.random() * 0.8 + 0.3).toFixed(1));
      urgency = 'Immediate';
    } else if (status === 'High Risk') {
      failurePrediction = `High Risk – Elevated ${machine.temperature > machine.tempThreshold ? 'Motor Thermal Drift' : 'Bearing Micro-Pitting'}`;
      estimatedTimeToFailureHours = Number((Math.random() * 2.5 + 1.2).toFixed(1));
      urgency = 'High';
    } else if (status === 'Warning') {
      failurePrediction = `Warning – Approaching upper tolerance boundary`;
      estimatedTimeToFailureHours = Number((Math.random() * 30 + 15).toFixed(0));
      urgency = 'Medium';
    }

    const updatedComponents = machine.components.map(c => {
      let compHealth = c.health;
      let compStatus: RiskLevel = 'Normal';
      if (c.name.toLowerCase().includes('motor') || c.name.toLowerCase().includes('spindle')) {
        compHealth = Math.round(healthScore * 0.95);
        compStatus = status;
      }
      return {
        ...c,
        health: Math.min(100, Math.max(20, compHealth)),
        status: compStatus,
        temp: machine.temperature
      };
    });

    const alternate = alternatePool.find(m => m.id !== machine.id && m.status === 'Normal');
    const activeDualSolution =
      status === 'High Risk' || status === 'Critical'
        ? generateDualSolutions(machine, alternate)
        : undefined;

    return {
      ...machine,
      healthScore,
      status,
      operatingCondition: condition,
      failurePrediction,
      failureProbability,
      estimatedTimeToFailureHours,
      maintenanceUrgency: urgency,
      components: updatedComponents,
      activeDualSolution
    };
  }, []);

  // Update telemetry for a machine
  const updateMachineTelemetry = useCallback(
    (
      machineId: string,
      updates: Partial<{
        temperature: number;
        vibration: number;
        rpm: number;
        loadPercentage: number;
        currentDraw: number;
      }>
    ) => {
      setMachines(prev => {
        const target = prev.find(m => m.id === machineId);
        if (!target) return prev;

        const updated: Machine = {
          ...target,
          ...updates,
          temperature: updates.temperature !== undefined ? updates.temperature : target.temperature,
          vibration: updates.vibration !== undefined ? updates.vibration : target.vibration,
          rpm: updates.rpm !== undefined ? updates.rpm : target.rpm,
          loadPercentage: updates.loadPercentage !== undefined ? updates.loadPercentage : target.loadPercentage,
        };

        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
        
        const newHistory = [
          ...updated.telemetryHistory.slice(-14),
          {
            time: timeStr,
            temp: updated.temperature,
            vibration: updated.vibration,
            load: updated.loadPercentage,
            powerKw: Number((updated.currentDraw * 0.415 * 1.732 * 0.88).toFixed(1))
          }
        ];
        updated.telemetryHistory = newHistory;

        const evaluated = evaluateMachineState(updated, prev);

        // Check if an alert needs to be generated
        if (evaluated.status === 'Critical' || evaluated.status === 'High Risk') {
          setAlerts(prevAlerts => {
            const existingUnresolved = prevAlerts.find(
              a => a.machineId === machineId && !a.resolved && a.riskLevel === evaluated.status
            );
            if (!existingUnresolved) {
              const newAlert: AlertNotification = {
                id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
                machineId: evaluated.id,
                machineName: evaluated.name,
                machineCode: evaluated.code,
                timestamp: 'Just now',
                riskLevel: evaluated.status,
                title: `${evaluated.status.toUpperCase()}: ${evaluated.temperature > evaluated.tempThreshold ? 'High Temperature' : 'Vibration Anomaly'} (${evaluated.temperature > evaluated.tempThreshold ? evaluated.temperature.toFixed(1) + '°C' : evaluated.vibration.toFixed(1) + ' mm/s'})`,
                description: evaluated.failurePrediction,
                abnormalParameter: evaluated.temperature > evaluated.tempThreshold ? 'Temperature' : 'Vibration RMS',
                currentValue: evaluated.temperature > evaluated.tempThreshold ? `${evaluated.temperature.toFixed(1)} °C` : `${evaluated.vibration.toFixed(1)} mm/s`,
                safeLimit: evaluated.temperature > evaluated.tempThreshold ? `${evaluated.tempThreshold} °C` : `${evaluated.vibrationThreshold} mm/s`,
                recommendedAction: evaluated.activeDualSolution
                  ? `AI Dual Solution ready: Choose between ${evaluated.activeDualSolution.option1.title} or ${evaluated.activeDualSolution.option2.title}.`
                  : 'Inspect cooling lines and bearing vibration.',
                targetRoles: ['Owner', 'Maintenance', 'Operator'],
                acknowledged: false,
                resolved: false,
                dualSolutionAvailable: true
              };

              if (evaluated.status === 'Critical') {
                soundSynth.playAlertCritical();
              } else {
                soundSynth.playAlertWarning();
              }

              return [newAlert, ...prevAlerts];
            }
            return prevAlerts;
          });
        }

        return prev.map(m => (m.id === machineId ? evaluated : m));
      });
    },
    [evaluateMachineState]
  );

  // Background real-time live IoT simulation loop
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setMachines(prev => {
        return prev.map(machine => {
          // Add micro jitter to keep visualizations alive
          const tempJitter = (Math.random() - 0.5) * 0.4;
          const vibJitter = (Math.random() - 0.5) * 0.08;
          const currentJitter = (Math.random() - 0.5) * 0.3;

          let newTemp = Math.max(30, Number((machine.temperature + tempJitter).toFixed(1)));
          let newVib = Math.max(0.2, Number((machine.vibration + vibJitter).toFixed(2)));
          let newCurrent = Math.max(5, Number((machine.currentDraw + currentJitter).toFixed(1)));

          const updated: Machine = {
            ...machine,
            temperature: newTemp,
            vibration: newVib,
            currentDraw: newCurrent,
          };

          const now = new Date();
          const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

          const newHistory = [
            ...updated.telemetryHistory.slice(-14),
            {
              time: timeStr,
              temp: newTemp,
              vibration: newVib,
              load: updated.loadPercentage,
              powerKw: Number((newCurrent * 0.415 * 1.732 * 0.88).toFixed(1))
            }
          ];
          updated.telemetryHistory = newHistory;

          return evaluateMachineState(updated, prev);
        });
      });
    }, 2500);

    return () => clearInterval(interval);
  }, [isSimulating, evaluateMachineState]);

  // Preset fault injection scenarios
  const applyPresetScenario = (
    scenario: 'normal' | 'cnc_overheat' | 'hydraulic_vibration' | 'injection_drift'
  ) => {
    soundSynth.playUiClick();
    if (scenario === 'normal') {
      resetAllToNormal();
    } else if (scenario === 'cnc_overheat') {
      updateMachineTelemetry('M-01', {
        temperature: 88.5,
        vibration: 3.9,
        loadPercentage: 92,
        currentDraw: 52.0
      });
      setSelectedMachineId('M-01');
    } else if (scenario === 'hydraulic_vibration') {
      updateMachineTelemetry('M-03', {
        temperature: 86.0,
        vibration: 7.8,
        loadPercentage: 95,
        currentDraw: 45.0
      });
      setSelectedMachineId('M-03');
    } else if (scenario === 'injection_drift') {
      updateMachineTelemetry('M-04', {
        temperature: 84.2,
        vibration: 3.4,
        loadPercentage: 88,
        currentDraw: 38.0
      });
      setSelectedMachineId('M-04');
    }
  };

  const resetAllToNormal = () => {
    setMachines(prev =>
      prev.map(m => {
        const normalTemp = m.tempThreshold - 15 + Math.random() * 5;
        const normalVib = m.vibrationThreshold * 0.4 + Math.random() * 0.2;
        const resetM: Machine = {
          ...m,
          temperature: Number(normalTemp.toFixed(1)),
          vibration: Number(normalVib.toFixed(2)),
          loadPercentage: 65,
          currentDraw: 30.0,
          status: 'Normal',
          operatingCondition: 'Optimal',
          healthScore: 95,
          failureProbability: 5,
          estimatedTimeToFailureHours: 1800,
          maintenanceUrgency: 'Low',
          activeDualSolution: undefined
        };
        return resetM;
      })
    );
    setAlerts(prev => prev.map(a => ({ ...a, resolved: true, acknowledged: true })));
    soundSynth.playSuccessChord();
  };

  const acknowledgeAlert = (alertId: string) => {
    soundSynth.playUiClick();
    setAlerts(prev => prev.map(a => (a.id === alertId ? { ...a, acknowledged: true } : a)));
  };

  const resolveAlert = (alertId: string) => {
    soundSynth.playSuccessChord();
    setAlerts(prev => prev.map(a => (a.id === alertId ? { ...a, resolved: true, acknowledged: true } : a)));
  };

  // Execute Dual AI Decision workflow
  const executeDecision = (
    machineId: string,
    option: SolutionOption,
    executedBy: string,
    role: string,
    notes?: string
  ) => {
    soundSynth.playSuccessChord();

    // Trigger visual confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}

    const target = machines.find(m => m.id === machineId);
    const savingsINR = option.type === 'continuity' ? 240000 : 380000;

    const newDecision: DecisionRecord = {
      id: `DEC-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: 'Just now',
      machineId,
      machineName: target?.name || 'Machine',
      machineCode: target?.code || 'CNC-01',
      anomalyReason: target?.failurePrediction || 'Abnormal sensor drift',
      selectedOption:
        option.type === 'maintenance'
          ? 'Immediate Preventive Maintenance'
          : 'Production Continuity Plan',
      selectedOptionType: option.type,
      estimatedCostINR: option.estimatedCostINR,
      actualCostINR: option.estimatedCostINR,
      downtimeHours: option.estimatedDowntimeHours,
      financialLossPreventedINR: savingsINR,
      executedBy,
      executorRole: role,
      status: 'In Progress',
      notes:
        notes ||
        (option.type === 'continuity'
          ? `Workload shifted to ${option.targetMachineName || 'Backup Unit'}; speed derated to protect tool.`
          : `Controlled line shutdown executed. Technician dispatched for overhaul.`)
    };

    setDecisions(prev => [newDecision, ...prev]);

    // Apply immediate protective mitigation on machine
    setMachines(prev =>
      prev.map(m => {
        if (m.id === machineId) {
          if (option.type === 'continuity') {
            return {
              ...m,
              temperature: m.tempThreshold - 4, // cooled down by derating
              vibration: m.vibrationThreshold * 0.75,
              loadPercentage: 55, // derated speed
              status: 'Warning',
              healthScore: 78,
              failurePrediction: 'Operating under Derated Continuity Mode',
              failureProbability: 18,
              maintenanceUrgency: 'Medium'
            };
          } else {
            return {
              ...m,
              temperature: 32.0, // cooled down to ambient
              vibration: 0.0,
              rpm: 0,
              loadPercentage: 0,
              currentDraw: 2.0,
              status: 'Normal',
              healthScore: 99,
              failurePrediction: 'Undergoing Scheduled Preventive Overhaul',
              failureProbability: 0,
              maintenanceUrgency: 'Low',
              activeDualSolution: undefined
            };
          }
        }
        return m;
      })
    );

    // Mark corresponding alerts as resolved
    setAlerts(prev =>
      prev.map(a =>
        a.machineId === machineId ? { ...a, resolved: true, acknowledged: true } : a
      )
    );
  };

  // Fleet Aggregates
  const activeHighRiskCount = machines.filter(m => m.status === 'High Risk' || m.status === 'Critical').length;
  const activeWarningCount = machines.filter(m => m.status === 'Warning').length;
  const healthyCount = machines.filter(m => m.status === 'Normal').length;
  const fleetHealthScore = Math.round(
    machines.reduce((acc, m) => acc + m.healthScore, 0) / machines.length
  );
  const totalLossPreventedINR = decisions.reduce(
    (acc, d) => acc + d.financialLossPreventedINR,
    0
  );

  return (
    <MachineContext.Provider
      value={{
        machines,
        alerts,
        decisions,
        selectedMachineId,
        setSelectedMachineId,
        selectedMachine,
        isSimulating,
        setIsSimulating,
        updateMachineTelemetry,
        applyPresetScenario,
        resetAllToNormal,
        acknowledgeAlert,
        resolveAlert,
        executeDecision,
        activeHighRiskCount,
        activeWarningCount,
        healthyCount,
        fleetHealthScore,
        totalLossPreventedINR
      }}
    >
      {children}
    </MachineContext.Provider>
  );
};

export const useMachines = (): MachineContextType => {
  const context = useContext(MachineContext);
  if (!context) {
    throw new Error('useMachines must be used within a MachineProvider');
  }
  return context;
};
