import { AlertNotification, DecisionRecord, UserPersona } from '../types';

export const mockPersonas: UserPersona[] = [
  {
    id: 'owner',
    name: 'Ramesh Kumar',
    title: 'Managing Director & Plant Owner',
    role: 'MSME Business Owner',
    avatar: '👨‍💼',
    department: 'Executive Management'
  },
  {
    id: 'maintenance',
    name: 'Priya Sharma',
    title: 'Lead Reliability & Maintenance Engineer',
    role: 'Maintenance Lead',
    avatar: '👩‍🔧',
    department: 'Plant Maintenance & Reliability'
  },
  {
    id: 'operator',
    name: 'Arunkumar S.',
    title: 'Senior CNC & Cell Specialist',
    role: 'Floor Operator',
    avatar: '👷‍♂️',
    department: 'Bay 1 Production Shop'
  }
];

export const initialAlerts: AlertNotification[] = [
  {
    id: 'ALT-1092',
    machineId: 'M-03',
    machineName: 'Precision Heavy Lathe #03',
    machineCode: 'LATHE-CNC-03',
    timestamp: 'Just now (13:02)',
    riskLevel: 'Critical',
    title: 'CRITICAL: Severe Spindle Bearing Vibration Spike (6.8 mm/s)',
    description: 'Bearing harmonic velocity exceeded safety envelope (3.5 mm/s). Imminent bearing seizure predicted within 48 minutes.',
    abnormalParameter: 'Vibration Velocity RMS',
    currentValue: '6.8 mm/s',
    safeLimit: '3.5 mm/s',
    recommendedAction: 'Immediate controlled deceleration or dynamic load shift to Injection Molder #04 via Dual AI Engine.',
    targetRoles: ['Owner', 'Operator', 'Maintenance'],
    acknowledged: false,
    resolved: false,
    dualSolutionAvailable: true
  },
  {
    id: 'ALT-1091',
    machineId: 'M-01',
    machineName: '5-Axis CNC Milling Center #01',
    machineCode: 'CNC-5AXIS-01',
    timestamp: '12 mins ago (12:50)',
    riskLevel: 'High Risk',
    title: 'HIGH RISK: Spindle Motor Overheating (79.4°C)',
    description: 'Motor winding temperature climbed past 75.0°C threshold. Cooling jacket pressure dropped by 18%.',
    abnormalParameter: 'Spindle Temperature',
    currentValue: '79.4 °C',
    safeLimit: '75.0 °C',
    recommendedAction: 'Derate cutting speed by 35% or perform immediate cooling flush to protect motor coils.',
    targetRoles: ['Owner', 'Maintenance'],
    acknowledged: false,
    resolved: false,
    dualSolutionAvailable: true
  },
  {
    id: 'ALT-1089',
    machineId: 'M-05',
    machineName: 'Rotary Screw Air Compressor #05',
    machineCode: 'COMPRESS-05',
    timestamp: '45 mins ago (12:17)',
    riskLevel: 'Warning',
    title: 'WARNING: Compressor Discharge Temp Rising (82.1°C)',
    description: 'Oil separator element differential pressure climbing towards maintenance limit.',
    abnormalParameter: 'Air/Oil Discharge Temp',
    currentValue: '82.1 °C',
    safeLimit: '85.0 °C',
    recommendedAction: 'Inspect air filter intake mesh and schedule separator cartridge swap on next shift break.',
    targetRoles: ['Maintenance', 'Operator'],
    acknowledged: true,
    resolved: false,
    dualSolutionAvailable: false
  }
];

export const initialDecisionHistory: DecisionRecord[] = [
  {
    id: 'DEC-802',
    timestamp: 'Yesterday 16:45',
    machineId: 'M-01',
    machineName: '5-Axis CNC Milling Center #01',
    machineCode: 'CNC-5AXIS-01',
    anomalyReason: 'Linear Way Lube Pressure Drop (0.4 bar)',
    selectedOption: 'Production Continuity Plan',
    selectedOptionType: 'continuity',
    estimatedCostINR: 6500,
    actualCostINR: 6200,
    downtimeHours: 0.2,
    financialLossPreventedINR: 185000,
    executedBy: 'Ramesh Kumar (Owner)',
    executorRole: 'MSME Business Owner',
    status: 'Completed',
    notes: 'Shifted 90 parts to CNC-B2; lubricator replenished during 22:00 break. Saved ₹1.85L in delivery penalty.'
  },
  {
    id: 'DEC-801',
    timestamp: '23 Aug 2026 10:15',
    machineId: 'M-02',
    machineName: '400-Ton Hydraulic Stamping Press #02',
    machineCode: 'HYD-PRESS-02',
    anomalyReason: 'Proportional Valve Response Lag (28ms > 15ms)',
    selectedOption: 'Immediate Preventive Maintenance',
    selectedOptionType: 'maintenance',
    estimatedCostINR: 12500,
    actualCostINR: 11800,
    downtimeHours: 2.1,
    financialLossPreventedINR: 420000,
    executedBy: 'Priya Sharma (Maintenance)',
    executorRole: 'Maintenance Lead',
    status: 'Completed',
    notes: 'Replaced pilot solenoid O-ring. Prevented complete hydraulic lockup and ₹4.2L die tooling smash.'
  },
  {
    id: 'DEC-799',
    timestamp: '19 Aug 2026 14:30',
    machineId: 'M-06',
    machineName: 'High-Pressure Feed Pump #06',
    machineCode: 'PUMP-FEED-06',
    anomalyReason: 'Mechanical Seal Micro-Cavitation Noise (78dB)',
    selectedOption: 'Immediate Preventive Maintenance',
    selectedOptionType: 'maintenance',
    estimatedCostINR: 9000,
    actualCostINR: 8500,
    downtimeHours: 1.5,
    financialLossPreventedINR: 260000,
    executedBy: 'Priya Sharma (Maintenance)',
    executorRole: 'Maintenance Lead',
    status: 'Completed',
    notes: 'Flushed suction strainer and reset suction head. Prevented complete impeller burnout.'
  }
];
