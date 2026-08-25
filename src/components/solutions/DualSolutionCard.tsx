import React, { useState } from 'react';
import { DualSolutions, SolutionOption, Machine } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useMachines } from '../../context/MachineContext';
import { ExecutionModal } from './ExecutionModal';
import {
  Sparkles,
  Wrench,
  Shuffle,
  Clock,
  IndianRupee,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  TrendingDown,
  ThumbsUp,
  Cpu
} from 'lucide-react';

interface DualSolutionCardProps {
  dualSolutions: DualSolutions;
  machine: Machine;
}

export const DualSolutionCard: React.FC<DualSolutionCardProps> = ({
  dualSolutions,
  machine
}) => {
  const { t } = useLanguage();
  const { currentUser } = useAuth();
  const { executeDecision } = useMachines();
  const [selectedOptionForExec, setSelectedOptionForExec] = useState<SolutionOption | null>(null);

  const { option1, option2 } = dualSolutions;

  const handleOpenExecution = (option: SolutionOption) => {
    setSelectedOptionForExec(option);
  };

  const handleConfirmExecution = (notes: string) => {
    if (selectedOptionForExec) {
      executeDecision(
        machine.id,
        selectedOptionForExec,
        currentUser.name,
        currentUser.role,
        notes
      );
      setSelectedOptionForExec(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Central Innovation Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/80 via-slate-900/90 to-purple-950/80 border border-cyan-500/30 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 text-xs font-mono font-bold tracking-wide">
              <Sparkles size={14} className="text-cyan-400 animate-spin" style={{ animationDuration: '4s' }} />
              MAIN INNOVATION: DUAL AI-BASED DECISION SUPPORT
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              {dualSolutions.anomalyTitle}
            </h2>
            <p className="text-xs text-slate-300">
              Root Cause: <span className="font-mono text-amber-400 font-semibold">{dualSolutions.triggerParameter}</span>. The AI has generated two distinct operational pathways below for plant management.
            </p>
          </div>

          <div className="shrink-0 bg-slate-950/80 px-4 py-2.5 rounded-xl border border-slate-800 text-right font-mono text-xs">
            <p className="text-slate-400">Target Machine</p>
            <p className="text-white font-bold text-sm">{machine.name}</p>
            <p className="text-rose-400">{machine.status} ({machine.healthScore}% Health)</p>
          </div>
        </div>
      </div>

      {/* Side-by-Side Dual AI Option Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* OPTION 1: Immediate Preventive Maintenance */}
        <div
          className={`glass-card rounded-2xl border transition-all duration-300 p-6 flex flex-col justify-between relative ${
            option1.recommended
              ? 'border-cyan-400/70 shadow-[0_0_30px_rgba(0,229,255,0.2)] ring-1 ring-cyan-400/40'
              : 'border-slate-800/90 opacity-95 hover:border-slate-700'
          }`}
        >
          {/* AI Recommended Badge */}
          {option1.recommended && (
            <div className="absolute -top-3.5 left-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-3.5 py-1 rounded-full text-xs font-bold font-mono tracking-wider shadow-lg flex items-center gap-1.5 border border-cyan-300/40">
              <Sparkles size={13} />
              {t.dualAI.recommendedBadge}
            </div>
          )}

          <div>
            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-4 pt-1">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400">
                  <Wrench size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{option1.title}</h3>
                  <p className="text-xs text-slate-400">{option1.subtitle}</p>
                </div>
              </div>
            </div>

            {/* AI Explanation Callout */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 mb-5 text-xs">
              <div className="flex items-center gap-1.5 text-cyan-400 font-semibold mb-1">
                <Cpu size={14} />
                <span>{t.dualAI.whyRecommended}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">{option1.aiRationale}</p>
            </div>

            {/* Key Comparison Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">{t.dualAI.estimatedCost}</span>
                <span className="text-base font-bold text-white">
                  ₹{option1.estimatedCostINR.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-slate-500 block">~${option1.estimatedCostUSD} USD</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">{t.dualAI.estimatedDowntime}</span>
                <span className="text-base font-bold text-rose-400 flex items-center gap-1">
                  <Clock size={14} />
                  {option1.estimatedDowntimeHours} Hours
                </span>
                <span className="text-[10px] text-slate-500 block">Direct Stoppage</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Risk Avoidance</span>
                <span className="text-base font-bold text-emerald-400 flex items-center gap-1">
                  <ShieldCheck size={14} />
                  {option1.catastrophicRiskReduction}%
                </span>
                <span className="text-[10px] text-slate-500 block">Burnout Elimination</span>
              </div>
            </div>

            {/* Impact & Urgency Row */}
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 mb-5 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">{t.dualAI.productionImpact}:</span>
                <span className="text-white font-medium">{option1.productionImpact}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{t.dualAI.urgency}:</span>
                <span className="text-amber-400 font-mono font-medium">{option1.urgency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{t.dualAI.slaRisk}:</span>
                <span className="text-emerald-400 font-mono font-medium">{option1.slaRisk} Penalty Risk</span>
              </div>
            </div>

            {/* Action Checklist */}
            <div className="mb-5 space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {t.dualAI.actionSteps}
              </h4>
              <div className="space-y-1.5">
                {option1.actionSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="w-4 h-4 rounded-full bg-slate-800 text-cyan-400 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs">
              <div className="space-y-1.5">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 size={13} /> Pros
                </span>
                {option1.pros.map((p, idx) => (
                  <p key={idx} className="text-slate-300 text-[11px]">• {p}</p>
                ))}
              </div>
              <div className="space-y-1.5">
                <span className="text-rose-400 font-semibold flex items-center gap-1">
                  <XCircle size={13} /> Trade-offs
                </span>
                {option1.cons.map((c, idx) => (
                  <p key={idx} className="text-slate-400 text-[11px]">• {c}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Action Execution Button */}
          <button
            onClick={() => handleOpenExecution(option1)}
            className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
              option1.recommended
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/25'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            <span>{t.dualAI.approveAndExecute} (Option 1)</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* OPTION 2: Production Continuity Plan */}
        <div
          className={`glass-card rounded-2xl border transition-all duration-300 p-6 flex flex-col justify-between relative ${
            option2.recommended
              ? 'border-cyan-400/70 shadow-[0_0_30px_rgba(0,229,255,0.2)] ring-1 ring-cyan-400/40'
              : 'border-slate-800/90 opacity-95 hover:border-slate-700'
          }`}
        >
          {/* AI Recommended Badge */}
          {option2.recommended && (
            <div className="absolute -top-3.5 left-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-3.5 py-1 rounded-full text-xs font-bold font-mono tracking-wider shadow-lg flex items-center gap-1.5 border border-cyan-300/40">
              <Sparkles size={13} />
              {t.dualAI.recommendedBadge}
            </div>
          )}

          <div>
            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-4 pt-1">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
                  <Shuffle size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{option2.title}</h3>
                  <p className="text-xs text-slate-400">{option2.subtitle}</p>
                </div>
              </div>
            </div>

            {/* AI Explanation Callout */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 mb-5 text-xs">
              <div className="flex items-center gap-1.5 text-cyan-400 font-semibold mb-1">
                <Cpu size={14} />
                <span>{t.dualAI.whyRecommended}</span>
              </div>
              <p className="text-slate-300 leading-relaxed">{option2.aiRationale}</p>
            </div>

            {/* Key Comparison Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5 font-mono text-xs">
              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">{t.dualAI.estimatedCost}</span>
                <span className="text-base font-bold text-white">
                  ₹{option2.estimatedCostINR.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-slate-500 block">~${option2.estimatedCostUSD} USD</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">{t.dualAI.estimatedDowntime}</span>
                <span className="text-base font-bold text-emerald-400 flex items-center gap-1">
                  <Clock size={14} />
                  {option2.estimatedDowntimeHours} Hours
                </span>
                <span className="text-[10px] text-emerald-500 block">Zero Direct Line Stop</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                <span className="text-slate-400 text-[11px] block">Risk Avoidance</span>
                <span className="text-base font-bold text-emerald-400 flex items-center gap-1">
                  <ShieldCheck size={14} />
                  {option2.catastrophicRiskReduction}%
                </span>
                <span className="text-[10px] text-slate-500 block">Derated Speed Control</span>
              </div>
            </div>

            {/* Impact & Urgency Row */}
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 mb-5 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">{t.dualAI.productionImpact}:</span>
                <span className="text-white font-medium">{option2.productionImpact}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{t.dualAI.urgency}:</span>
                <span className="text-cyan-400 font-mono font-medium">{option2.urgency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Target Shift Machine:</span>
                <span className="text-cyan-300 font-mono font-bold">{option2.targetMachineName}</span>
              </div>
            </div>

            {/* Action Checklist */}
            <div className="mb-5 space-y-2">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                {t.dualAI.actionSteps}
              </h4>
              <div className="space-y-1.5">
                {option2.actionSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="w-4 h-4 rounded-full bg-slate-800 text-cyan-400 flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-xs">
              <div className="space-y-1.5">
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 size={13} /> Pros
                </span>
                {option2.pros.map((p, idx) => (
                  <p key={idx} className="text-slate-300 text-[11px]">• {p}</p>
                ))}
              </div>
              <div className="space-y-1.5">
                <span className="text-amber-400 font-semibold flex items-center gap-1">
                  <AlertTriangle size={13} /> Considerations
                </span>
                {option2.cons.map((c, idx) => (
                  <p key={idx} className="text-slate-400 text-[11px]">• {c}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Action Execution Button */}
          <button
            onClick={() => handleOpenExecution(option2)}
            className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
              option2.recommended
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/25'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            <span>{t.dualAI.approveAndExecute} (Option 2)</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Execution Confirmation Modal */}
      {selectedOptionForExec && (
        <ExecutionModal
          machine={machine}
          option={selectedOptionForExec}
          isOpen={!!selectedOptionForExec}
          onClose={() => setSelectedOptionForExec(null)}
          onConfirm={handleConfirmExecution}
        />
      )}
    </div>
  );
};
