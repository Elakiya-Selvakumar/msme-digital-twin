import React from 'react';
import { useMachines } from '../context/MachineContext';
import { useLanguage } from '../context/LanguageContext';
import { DualSolutionCard } from '../components/solutions/DualSolutionCard';
import { SolutionComparisonMatrix } from '../components/solutions/SolutionComparisonMatrix';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export const AIDecisionPage: React.FC = () => {
  const { machines, selectedMachineId, setSelectedMachineId, selectedMachine } = useMachines();
  const { t } = useLanguage();

  // Find candidate machines that currently have active Dual AI recommendations
  const alertMachines = machines.filter(m => m.activeDualSolution);

  const activeMachine =
    (selectedMachine && selectedMachine.activeDualSolution ? selectedMachine : null) ||
    alertMachines[0] ||
    machines[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="glass-card p-6 rounded-2xl border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400">
              <Sparkles size={20} className="animate-spin" style={{ animationDuration: '6s' }} />
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Dual AI-Based Solution Recommendation Center
            </h2>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Our premier innovation: Dynamically generating two data-backed operational paths for every predicted machine failure.
          </p>
        </div>

        {/* Machine Switcher Pill Tabs */}
        {alertMachines.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-mono">Active Anomaly Fleet:</span>
            <div className="flex items-center gap-1.5">
              {alertMachines.map(m => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMachineId(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                    m.id === activeMachine.id
                      ? 'bg-cyan-500 text-white shadow-md shadow-cyan-500/25'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {m.code}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Dual AI Solution Cards */}
      {activeMachine && activeMachine.activeDualSolution ? (
        <div className="space-y-8">
          <DualSolutionCard
            dualSolutions={activeMachine.activeDualSolution}
            machine={activeMachine}
          />

          <SolutionComparisonMatrix
            dualSolutions={activeMachine.activeDualSolution}
          />
        </div>
      ) : (
        <div className="glass-card p-12 rounded-3xl border border-slate-800 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
            <CheckCircle2 size={30} />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-lg font-bold text-white">All Machines Operating In Optimal Range</h3>
            <p className="text-xs text-slate-400">
              No High Risk or Critical failures currently predicted. You can use the bottom-right <strong>IoT Fault Simulator</strong> to trigger a test anomaly (e.g. CNC Overheating or Lathe Bearing Surge) to see Dual AI recommendations in action!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
