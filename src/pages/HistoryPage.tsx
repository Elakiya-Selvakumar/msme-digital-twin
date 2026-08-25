import React from 'react';
import { useMachines } from '../context/MachineContext';
import { useLanguage } from '../context/LanguageContext';
import {
  History,
  Wrench,
  Shuffle
} from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const { decisions } = useMachines();
  const { t } = useLanguage();

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <History className="text-cyan-400" size={22} />
            Alert & Decision Audit History
          </h2>
          <p className="text-xs text-slate-400">
            Historical log of all machine anomalies, executed Dual AI recommendations, downtime avoided, and recovery metrics
          </p>
        </div>

        <div className="text-xs font-mono text-cyan-400 px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-800/40">
          Total Logged Actions: {decisions.length} Records
        </div>
      </div>

      {/* Decision Records Table */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6 overflow-x-auto">
        <table className="w-full text-left text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="pb-3 font-sans font-semibold">Incident / Date</th>
              <th className="pb-3 font-sans font-semibold">Machine</th>
              <th className="pb-3 font-sans font-semibold">Predicted Anomaly</th>
              <th className="pb-3 font-sans font-semibold">Selected AI Solution</th>
              <th className="pb-3 font-sans font-semibold">Downtime Saved</th>
              <th className="pb-3 font-sans font-semibold">Loss Prevented</th>
              <th className="pb-3 font-sans font-semibold">Authorized By</th>
              <th className="pb-3 font-sans font-semibold">Recovery Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {decisions.map(rec => (
              <tr key={rec.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3.5">
                  <span className="font-bold text-cyan-400">{rec.id}</span>
                  <p className="text-[10px] text-slate-500 font-sans">{rec.timestamp}</p>
                </td>

                <td className="py-3.5">
                  <span className="text-white font-bold">{rec.machineCode}</span>
                  <p className="text-[10px] text-slate-400 font-sans">{rec.machineName}</p>
                </td>

                <td className="py-3.5 max-w-[200px]">
                  <p className="text-slate-300 line-clamp-2">{rec.anomalyReason}</p>
                </td>

                <td className="py-3.5">
                  <div className="flex items-center gap-1.5">
                    {rec.selectedOptionType === 'maintenance' ? (
                      <Wrench size={13} className="text-rose-400 shrink-0" />
                    ) : (
                      <Shuffle size={13} className="text-cyan-400 shrink-0" />
                    )}
                    <span className="text-white font-medium">{rec.selectedOption}</span>
                  </div>
                  <p className="text-[10px] text-slate-500">
                    Est. Cost: ₹{rec.estimatedCostINR.toLocaleString('en-IN')}
                  </p>
                </td>

                <td className="py-3.5 font-bold text-emerald-400">
                  {rec.downtimeHours} Hours
                </td>

                <td className="py-3.5 font-bold text-purple-400">
                  ₹{rec.financialLossPreventedINR.toLocaleString('en-IN')}
                </td>

                <td className="py-3.5">
                  <span className="text-slate-200">{rec.executedBy}</span>
                  <p className="text-[10px] text-slate-500 font-sans">{rec.executorRole}</p>
                </td>

                <td className="py-3.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      rec.status === 'Completed'
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                    }`}
                  >
                    {rec.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
