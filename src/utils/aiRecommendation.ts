import { Machine, DualSolutions, SolutionOption, RiskLevel } from '../types';

/**
 * Intelligent Dual AI Solution Generator
 * Dynamically computes Option 1 (Preventive Maintenance) and Option 2 (Production Continuity)
 * tailored to machine specifics, shop floor workload, and estimated financial impact.
 */
export function generateDualSolutions(
  machine: Machine,
  alternateCandidate?: Machine
): DualSolutions {
  const isCritical = machine.status === 'Critical';
  const isThermal = machine.temperature > machine.tempThreshold;
  const isVibration = machine.vibration > machine.vibrationThreshold;

  let anomalyTitle = 'Abnormal Operating Parameters Detected';
  let triggerParameter = 'Multiple Sensor Drift';

  if (isThermal && isVibration) {
    anomalyTitle = `Severe Dual Anomaly: Overheating (${machine.temperature.toFixed(1)}°C) & High Vibration (${machine.vibration.toFixed(1)} mm/s)`;
    triggerParameter = `Spindle Bearings Thermal & Harmonic Surge`;
  } else if (isThermal) {
    anomalyTitle = `High Temperature Alert: Motor/Spindle Exceeding Threshold (${machine.temperature.toFixed(1)}°C > ${machine.tempThreshold}°C)`;
    triggerParameter = `Thermal Runaway / Cooling Jacket Choke`;
  } else if (isVibration) {
    anomalyTitle = `Critical Vibration Surge: Spindle/Shaft Misalignment (${machine.vibration.toFixed(1)} mm/s > ${machine.vibrationThreshold} mm/s)`;
    triggerParameter = `Bearing Inner Race Degradation`;
  }

  // Calculate realistic financial numbers for MSMEs (in INR and USD equivalents)
  const baseCost = isCritical ? 14500 : 8500;
  const laborCost = 3500;
  const opt1Cost = baseCost + laborCost;
  const opt1Downtime = isCritical ? 3.5 : 2.0;
  const opt1UnitsDelayed = Math.round(opt1Downtime * 35); // 35 units per hour output rate

  // Alternate Machine logic for Workload Reallocation
  const targetId = alternateCandidate?.id || 'M-04';
  const targetName = alternateCandidate?.name || 'Industrial Injection Molder #04 (Bay 2)';
  const opt2Cost = 4200 + 3000; // Tooling calibration + shift differential
  const opt2Downtime = 0.3; // 20 mins to calibrate and switch CAD/CAM programs
  const opt2UnitsDelayed = 8; // minimal delay during switchover

  // Determine which option the AI recommends based on failure severity
  // If Critical risk of catastrophic lockup within < 1 hr -> Recommend Immediate Maintenance
  // If High Risk with manageable derating -> Recommend Production Continuity
  const recommendMaintenance = isCritical || machine.estimatedTimeToFailureHours < 1.5;

  const option1: SolutionOption = {
    id: 'opt-1',
    type: 'maintenance',
    title: 'Option 1: Immediate Preventive Maintenance',
    subtitle: 'Controlled Safety Shutdown, Component Inspection & Lubricant Refresh',
    estimatedCostINR: opt1Cost,
    estimatedCostUSD: Math.round(opt1Cost / 85),
    estimatedDowntimeHours: opt1Downtime,
    productionImpact: `${opt1UnitsDelayed} units delayed in current shift`,
    unitsDelayed: opt1UnitsDelayed,
    urgency: isCritical ? 'Immediate (Within 15 mins)' : 'High (Within 45 mins)',
    slaRisk: isCritical ? 'Low' : 'Low',
    catastrophicRiskReduction: 99,
    recommended: recommendMaintenance,
    aiRationale: recommendMaintenance
      ? `Critical wear index (${machine.failureProbability}% failure probability within ${machine.estimatedTimeToFailureHours}h). Continuing operation risks permanent spindle motor burnout worth ₹2,80,000.`
      : `Complete overhaul guarantees 100% restored machine reliability, but halts Bay line for ${opt1Downtime} hours.`,
    actionSteps: [
      `Initiate controlled deceleration to 0 RPM and lock out power.`,
      `Inspect cooling line flow rate and clean magnetic filter traps.`,
      `Flush degraded bearing grease and inject synthetic ISO VG 68 lubricant.`,
      `Check shaft runout with dial gauge (<0.005 mm tolerance).`,
      `Execute 15-minute diagnostic spin test before returning to production.`
    ],
    pros: [
      '100% eliminates risk of catastrophic spindle/tooling destruction',
      'Extends overall machine lifespan by 18-24 months',
      'Direct maintenance cost is fully predictable (₹' + opt1Cost.toLocaleString('en-IN') + ')'
    ],
    cons: [
      `Requires ${opt1Downtime} hours of complete bay stoppage`,
      `Current order batch delivery delayed by ${opt1Downtime} hours`
    ]
  };

  const option2: SolutionOption = {
    id: 'opt-2',
    type: 'continuity',
    title: 'Option 2: Production Continuity Plan',
    subtitle: 'Dynamic Workload Shift to Alternate Machine + Derated Running',
    targetMachineId: targetId,
    targetMachineName: targetName,
    estimatedCostINR: opt2Cost,
    estimatedCostUSD: Math.round(opt2Cost / 85),
    estimatedDowntimeHours: opt2Downtime,
    productionImpact: `Zero client SLA penalty; only ${opt2UnitsDelayed} units transitional delay`,
    unitsDelayed: opt2UnitsDelayed,
    urgency: 'Scheduled for Off-Peak Shift (22:00 IST)',
    slaRisk: 'Zero',
    catastrophicRiskReduction: 86,
    recommended: !recommendMaintenance,
    aiRationale: !recommendMaintenance
      ? `Allows 100% on-time dispatch of urgent purchase orders. Derating speed to 65% with coolant booster maintains safe thermal boundary while transferring 80% quota to ${targetName}.`
      : `High emergency risk makes continuous running risky unless speed is heavily derated immediately.`,
    actionSteps: [
      `Auto-route pending CAM job queue from ${machine.code} to ${targetName}.`,
      `Derate ${machine.code} cutting feed rate by 35% and boost coolant valve by 20%.`,
      `Dispatch technician notification to stage replacement bearings at Bay 1 tooling cart.`,
      `Automatically schedule maintenance work order for tonight's 22:00 low-load window.`
    ],
    pros: [
      'Zero customer delivery delays or missed SLA penalty clauses',
      `Saves ${Math.max(0, opt1Downtime - opt2Downtime).toFixed(1)} hours of costly daytime peak downtime`,
      'Maintains MSME cash flow and customer trust during peak season'
    ],
    cons: [
      `Requires brief 20-minute setup calibration on ${targetName}`,
      'Must perform maintenance tonight without postponing further'
    ]
  };

  return {
    machineId: machine.id,
    machineName: machine.name,
    anomalyTitle,
    triggerParameter,
    recommendedOptionId: recommendMaintenance ? 'opt-1' : 'opt-2',
    option1,
    option2
  };
}

/**
 * Calculates current machine health score based on sensor telemetry
 */
export function calculateMachineHealth(
  temp: number,
  tempThreshold: number,
  vibration: number,
  vibrationThreshold: number
): { healthScore: number; status: RiskLevel; condition: 'Optimal' | 'Degraded' | 'Strained' | 'Emergency' } {
  const tempRatio = temp / tempThreshold;
  const vibRatio = vibration / vibrationThreshold;
  const maxStress = Math.max(tempRatio, vibRatio);

  let healthScore = 100;
  let status: RiskLevel = 'Normal';
  let condition: 'Optimal' | 'Degraded' | 'Strained' | 'Emergency' = 'Optimal';

  if (maxStress > 1.35) {
    healthScore = Math.max(15, Math.round(100 - maxStress * 55));
    status = 'Critical';
    condition = 'Emergency';
  } else if (maxStress > 1.1) {
    healthScore = Math.round(100 - maxStress * 38);
    status = 'High Risk';
    condition = 'Strained';
  } else if (maxStress > 0.88) {
    healthScore = Math.round(100 - maxStress * 22);
    status = 'Warning';
    condition = 'Degraded';
  } else {
    healthScore = Math.min(100, Math.round(100 - maxStress * 10));
    status = 'Normal';
    condition = 'Optimal';
  }

  return { healthScore, status, condition };
}
