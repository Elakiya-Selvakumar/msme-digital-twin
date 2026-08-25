import React, { useState } from 'react';
import { SolutionOption, Machine } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { CheckCircle, AlertTriangle, ShieldCheck, Wrench, ArrowRight, Loader2, X } from 'lucide-react';

interface ExecutionModalProps {
  machine: Machine;
  option: SolutionOption;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (notes: string) => void;
}

export const ExecutionModal: React.FC<ExecutionModalProps> = ({
  machine,
  option,
  isOpen,
  onClose,
  onConfirm
}) => {
  const { t } = useLanguage();
  const { currentUser } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notes, setNotes] = useState('');
  const [stepIndex, setStepIndex] = useState(0);

  if (!isOpen) return null;

  const handleExecute = () => {
    setIsSubmitting(true);
    // Simulate multi-step dispatch workflow
    const steps = ['Verifying machine interlocks...', 'Dispatching technician notification...', 'Adjusting CAM routing...', 'Finalizing execution record...'];
    
    let current = 0;
    const interval = setInterval(() => {
      current++;
      setStepIndex(current);
      if (current >= steps.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIsSubmitting(false);
          onConfirm(notes);
          onClose();
        }, 400);
      }
    }, 450);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-card max-w-xl w-full rounded-2xl border border-cyan-500/40 p-6 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={isSubmitting}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-3 rounded-xl border ${option.type === 'maintenance' ? 'bg-rose-500/15 border-rose-500/30 text-rose-400' : 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400'}`}>
            {option.type === 'maintenance' ? <Wrench size={24} /> : <ShieldCheck size={24} />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">
              Confirm & Execute AI Decision
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Target Machine: {machine.name} ({machine.code})
            </p>
          </div>
        </div>

        {/* Selected Plan Summary Card */}
        <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 mb-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
              {option.type === 'maintenance' ? 'Immediate Maintenance Plan' : 'Production Continuity Plan'}
            </span>
            <span className="text-xs font-mono font-bold text-emerald-400">
              Est. Cost: ₹{option.estimatedCostINR.toLocaleString('en-IN')} (~${option.estimatedCostUSD})
            </span>
          </div>

          <h4 className="text-sm font-bold text-white">{option.title}</h4>
          <p className="text-xs text-slate-300">{option.subtitle}</p>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs font-mono">
            <div>
              <span className="text-slate-400">Downtime Impact: </span>
              <span className="text-white font-bold">{option.estimatedDowntimeHours} Hours</span>
            </div>
            <div>
              <span className="text-slate-400">Catastrophic Risk: </span>
              <span className="text-emerald-400 font-bold">-{option.catastrophicRiskReduction}%</span>
            </div>
          </div>
        </div>

        {/* Action Execution Steps Checklist */}
        <div className="mb-4 space-y-1.5">
          <p className="text-xs font-semibold text-slate-300">Automated Dispatch Sequence:</p>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {option.actionSteps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                <CheckCircle size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Authorizing Persona */}
        <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 mb-4 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="text-lg">{currentUser.avatar}</span>
            <div>
              <p className="text-white font-medium">{currentUser.name}</p>
              <p className="text-slate-400 font-mono text-[11px]">{currentUser.role}</p>
            </div>
          </div>
          <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 font-mono">
            Authorized
          </span>
        </div>

        {/* Optional Notes Input */}
        <div className="mb-5">
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Operator / Decision Notes (Optional):
          </label>
          <input
            type="text"
            placeholder="e.g. Approved shift swap; tooling team notified."
            value={notes}
            onChange={e => setNotes(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-sans"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-800/80">
          <button
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 text-xs font-medium rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleExecute}
            disabled={isSubmitting}
            className="px-5 py-2 text-xs font-bold rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition-all transform active:scale-95"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={14} className="animate-spin" />
                <span>Executing Workflow...</span>
              </>
            ) : (
              <>
                <span>Approve & Dispatch Work Order</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
