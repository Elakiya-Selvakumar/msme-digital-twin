export type RiskLevel = 'Normal' | 'Warning' | 'High Risk' | 'Critical';
export type OperatingCondition = 'Optimal' | 'Degraded' | 'Strained' | 'Emergency';

export interface TelemetryPoint {
  time: string;
  temp: number;
  vibration: number;
  load: number;
  powerKw: number;
}

export interface FftPoint {
  freq: number;
  amplitude: number;
}

export interface MachineComponent {
  id: string;
  name: string;
  health: number; // 0-100
  status: RiskLevel;
  temp: number;
  vibration: number;
  details: string;
}

export interface SolutionOption {
  id: string;
  type: 'maintenance' | 'continuity';
  title: string;
  subtitle: string;
  estimatedCostINR: number;
  estimatedCostUSD: number;
  estimatedDowntimeHours: number;
  productionImpact: string;
  unitsDelayed: number;
  urgency: string;
  slaRisk: 'Zero' | 'Low' | 'Moderate' | 'High';
  catastrophicRiskReduction: number; // percentage, e.g. 98%
  recommended: boolean;
  aiRationale: string;
  targetMachineId?: string;
  targetMachineName?: string;
  actionSteps: string[];
  pros: string[];
  cons: string[];
}

export interface DualSolutions {
  machineId: string;
  machineName: string;
  anomalyTitle: string;
  triggerParameter: string;
  recommendedOptionId: string;
  option1: SolutionOption;
  option2: SolutionOption;
}

export interface Machine {
  id: string;
  code: string;
  name: string;
  type: 'CNC Milling' | 'Hydraulic Press' | 'Precision Lathe' | 'Injection Molding' | 'Air Compressor' | 'Feed Pump';
  bay: string;
  model: string;
  installationDate: string;
  status: RiskLevel;
  operatingCondition: OperatingCondition;
  healthScore: number; // 0-100
  temperature: number; // °C
  tempThreshold: number; // °C
  vibration: number; // mm/s RMS
  vibrationThreshold: number; // mm/s
  rpm: number;
  currentDraw: number; // Amps
  acousticDb: number;
  operatingHours: number;
  loadPercentage: number;
  failurePrediction: string;
  failureProbability: number; // 0-100%
  estimatedTimeToFailureHours: number;
  maintenanceUrgency: 'Low' | 'Medium' | 'High' | 'Immediate';
  telemetryHistory: TelemetryPoint[];
  fftSpectrum: FftPoint[];
  components: MachineComponent[];
  activeDualSolution?: DualSolutions;
}

export interface AlertNotification {
  id: string;
  machineId: string;
  machineName: string;
  machineCode: string;
  timestamp: string;
  riskLevel: RiskLevel;
  title: string;
  description: string;
  abnormalParameter: string;
  currentValue: string;
  safeLimit: string;
  recommendedAction: string;
  targetRoles: ('Owner' | 'Operator' | 'Maintenance')[];
  acknowledged: boolean;
  resolved: boolean;
  dualSolutionAvailable: boolean;
}

export interface DecisionRecord {
  id: string;
  timestamp: string;
  machineId: string;
  machineName: string;
  machineCode: string;
  anomalyReason: string;
  selectedOption: 'Immediate Preventive Maintenance' | 'Production Continuity Plan';
  selectedOptionType: 'maintenance' | 'continuity';
  estimatedCostINR: number;
  actualCostINR: number;
  downtimeHours: number;
  financialLossPreventedINR: number;
  executedBy: string;
  executorRole: string;
  status: 'Completed' | 'In Progress' | 'Scheduled';
  notes: string;
}

export interface UserPersona {
  id: 'owner' | 'maintenance' | 'operator';
  name: string;
  title: string;
  role: 'MSME Business Owner' | 'Maintenance Lead' | 'Floor Operator';
  avatar: string;
  department: string;
}

export type LanguageCode = 'en' | 'ta' | 'hi';

export interface VoiceAssistantMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  language: LanguageCode;
  actionTriggered?: {
    type: 'NAVIGATE' | 'TRIGGER_FAULT' | 'FILTER' | 'SELECT_SOLUTION';
    payload: any;
  };
}
