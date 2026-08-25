import React, { useState } from 'react';
import { useMachines } from '../context/MachineContext';
import { useLanguage } from '../context/LanguageContext';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  Check
} from 'lucide-react';

interface AlertsPageProps {
  onSelectMachine: (id: string) => void;
  onNavigate: (page: string) => void;
}

export const AlertsPage: React.FC<AlertsPageProps> = ({
  onSelectMachine,
  onNavigate
}) => {
  const { alerts, acknowledgeAlert, resolveAlert } = useMachines();
  const { t } = useLanguage();
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  const unreadAlerts = alerts.filter(a => !a.resolved);
  const resolvedAlerts = alerts.filter(a => a.resolved);

  const filteredUnread = unreadAlerts.filter(
    a => filterSeverity === 'all' || a.riskLevel.toLowerCase() === filterSeverity.toLowerCase()
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <ShieldAlert className="text-rose-400" size={22} />
            Intelligent Incident & Alert Center
          </h2>
          <p className="text-xs text-slate-400">
            Multi-role notifications dispatched to MSME Owner, Floor Operators, and Maintenance Engineers
          </p>
        </div>

        {/* Severity Filter */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl text-xs font-mono">
          {['all', 'Critical', 'High Risk', 'Warning'].map(sev => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1 rounded-lg transition-all ${
                filterSeverity === sev
                  ? 'bg-rose-500 text-white font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {sev === 'all' ? 'All Severities' : sev}
            </button>
          ))}
        </div>
      </div>

      {/* Active Unresolved Alerts List */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">
          Active Urgent Incidents ({filteredUnread.length})
        </h3>

        {filteredUnread.length === 0 ? (
          <div className="glass-card p-8 rounded-2xl border border-slate-800 text-center space-y-2">
            <CheckCircle2 size={32} className="text-emerald-400 mx-auto" />
            <h4 className="text-base font-bold text-white">Zero Active Critical Alerts</h4>
            <p className="text-xs text-slate-400">All machine sensor metrics are running within nominal factory bounds.</p>
          </div>
        ) : (
          filteredUnread.map(alert => {
            const isCrit = alert.riskLevel === 'Critical';

            return (
              <div
                key={alert.id}
                className={`glass-card p-6 rounded-2xl border transition-all duration-300 ${
                  isCrit
                    ? 'border-rose-500/60 shadow-[0_0_25px_rgba(244,63,94,0.15)] bg-gradient-to-r from-rose-950/20 to-slate-900'
                    : 'border-amber-500/40 bg-gradient-to-r from-amber-950/15 to-slate-900'
                }`}
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3">
                    <StatusBadge status={alert.riskLevel} size="md" />
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-950 text-cyan-400 border border-slate-800">
                      {alert.machineCode}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                      <Clock size={12} /> {alert.timestamp}
                    </span>
                  </div>

                  {/* Target Roles */}
                  <div className="flex items-center gap-1.5 text-[11px] font-mono">
                    <span className="text-slate-500">Notified Roles:</span>
                    {alert.targetRoles.map((role, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <h4 className="text-base font-bold text-white">{alert.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{alert.description}</p>
                </div>

                {/* Metric Readout & Recommended Action */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 mb-4 text-xs font-mono">
                  <div>
                    <span className="text-slate-400 text-[11px]">Abnormal Metric:</span>
                    <p className="text-white font-bold">
                      {alert.abnormalParameter}: <span className="text-rose-400">{alert.currentValue}</span> (Safe: &lt;{alert.safeLimit})
                    </p>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[11px]">Recommended Immediate Step:</span>
                    <p className="text-emerald-400 font-bold">{alert.recommendedAction}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
                  <div className="flex items-center gap-2">
                    {!alert.acknowledged ? (
                      <button
                        onClick={() => acknowledgeAlert(alert.id)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-medium transition-colors"
                      >
                        Acknowledge Alert
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                        <Check size={13} /> Acknowledged by Team
                      </span>
                    )}

                    <button
                      onClick={() => resolveAlert(alert.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white text-xs font-mono transition-colors"
                    >
                      Dismiss / Resolve
                    </button>
                  </div>

                  {alert.dualSolutionAvailable && (
                    <button
                      onClick={() => {
                        onSelectMachine(alert.machineId);
                        onNavigate('ai-solutions');
                      }}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 transition-all"
                    >
                      <Sparkles size={14} />
                      <span>Launch Dual AI Solution Engine</span>
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Historical Resolved Alerts Section */}
      {resolvedAlerts.length > 0 && (
        <div className="pt-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase font-mono tracking-wider">
            Recently Resolved Incidents Audit Log ({resolvedAlerts.length})
          </h3>

          <div className="space-y-2">
            {resolvedAlerts.map(alert => (
              <div
                key={alert.id}
                className="glass-card p-3.5 rounded-xl border border-slate-800/80 opacity-70 flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-medium text-slate-300 line-clamp-1">{alert.title}</p>
                    <p className="text-[10px] text-slate-500 font-mono">{alert.machineCode} • {alert.timestamp}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-mono">
                  Resolved
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
