import React from 'react';
import { useMachines } from '../context/MachineContext';
import { useLanguage } from '../context/LanguageContext';
import { MetricCard } from '../components/common/MetricCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { FactoryFloorPlan } from '../components/digitalTwin/FactoryFloorPlan';
import {
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Activity,
  IndianRupee,
  Sparkles,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface DashboardPageProps {
  onNavigate: (page: string) => void;
  onSelectMachine: (machineId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  onNavigate,
  onSelectMachine
}) => {
  const {
    machines,
    alerts,
    activeHighRiskCount,
    healthyCount,
    fleetHealthScore,
    totalLossPreventedINR
  } = useMachines();

  const { t } = useLanguage();

  const unreadAlerts = alerts.filter(a => !a.resolved);
  const criticalAlert = unreadAlerts.find(a => a.riskLevel === 'Critical' || a.riskLevel === 'High Risk');

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner if Critical Alert is active */}
      {criticalAlert && (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/80 via-slate-900 to-amber-950/80 border border-rose-500/50 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400 animate-pulse">
              <ShieldAlert size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-rose-500 text-white">
                  URGENT ACTION REQUIRED
                </span>
                <span className="text-xs text-slate-400 font-mono">{criticalAlert.timestamp}</span>
              </div>
              <h3 className="text-sm font-bold text-white mt-0.5">{criticalAlert.title}</h3>
              <p className="text-xs text-slate-300">
                Abnormal Parameter: <strong className="text-rose-400 font-mono">{criticalAlert.abnormalParameter} ({criticalAlert.currentValue})</strong>.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => {
                onSelectMachine(criticalAlert.machineId);
                onNavigate('ai-solutions');
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 flex items-center gap-1.5 transition-all"
            >
              <Sparkles size={14} />
              <span>Launch Dual AI Solution</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Top KPI Metrics Overview Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title={t.metrics.totalMachines}
          value={`${machines.length} Units`}
          subtitle="All factory cells monitored"
          icon={Cpu}
          variant="cyan"
          trend={{ value: '100% online', positive: true }}
          onClick={() => onNavigate('monitoring')}
        />

        <MetricCard
          title={t.metrics.healthyMachines}
          value={`${healthyCount} Units`}
          subtitle="Operating in optimal range"
          icon={CheckCircle2}
          variant="emerald"
          trend={{ value: `${((healthyCount / machines.length) * 100).toFixed(0)}% optimal`, positive: true }}
          onClick={() => onNavigate('monitoring')}
        />

        <MetricCard
          title={t.metrics.highRiskMachines}
          value={`${activeHighRiskCount} Units`}
          subtitle="Immediate attention required"
          icon={Flame}
          variant={activeHighRiskCount > 0 ? 'rose' : 'cyan'}
          trend={{ value: activeHighRiskCount > 0 ? 'Urgent Review' : 'Zero Critical', positive: activeHighRiskCount === 0 }}
          onClick={() => onNavigate('alerts')}
        />

        <MetricCard
          title={t.metrics.lossesPrevented}
          value={`₹${(totalLossPreventedINR / 100000).toFixed(1)} Lakhs`}
          subtitle="~$18,500 USD Saved"
          icon={IndianRupee}
          variant="purple"
          trend={{ value: '+₹2.4L this week', positive: true }}
          onClick={() => onNavigate('reports')}
        />
      </div>

      {/* Factory Floor Digital Twin Section */}
      <FactoryFloorPlan />

      {/* Live Fleet Machine Quick Cards Grid */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <Activity size={20} className="text-cyan-400" />
              Machine Telemetry & Health Stream
            </h3>
            <p className="text-xs text-slate-400">Live IoT sensor metrics across all shop bays</p>
          </div>

          <button
            onClick={() => onNavigate('monitoring')}
            className="text-xs text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1"
          >
            <span>View Full Fleet Grid</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {machines.map(machine => {
            const isHigh = machine.status === 'High Risk' || machine.status === 'Critical';

            return (
              <div
                key={machine.id}
                onClick={() => {
                  onSelectMachine(machine.id);
                  onNavigate('machine-detail');
                }}
                className={`glass-card p-5 rounded-2xl border transition-all duration-300 cursor-pointer group ${
                  isHigh
                    ? 'border-rose-500/50 hover:border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.15)]'
                    : 'border-slate-800 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(0,229,255,0.1)]'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                      {machine.code}
                    </span>
                    <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors mt-1">
                      {machine.name}
                    </h4>
                    <p className="text-[11px] text-slate-400">{machine.bay}</p>
                  </div>

                  <StatusBadge status={machine.status} size="sm" />
                </div>

                {/* Health & Sensor Bar */}
                <div className="space-y-2.5 pt-2 border-t border-slate-800/80 font-mono text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 text-[11px]">Machine Health:</span>
                    <span className={`font-bold ${machine.healthScore < 50 ? 'text-rose-400' : machine.healthScore < 75 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {machine.healthScore}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        machine.healthScore < 50
                          ? 'bg-rose-500'
                          : machine.healthScore < 75
                          ? 'bg-amber-400'
                          : 'bg-emerald-400'
                      }`}
                      style={{ width: `${machine.healthScore}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                    <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-500 text-[10px] block">TEMP</span>
                      <span className={`font-bold ${machine.temperature > machine.tempThreshold ? 'text-rose-400' : 'text-slate-200'}`}>
                        {machine.temperature.toFixed(1)} °C
                      </span>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
                      <span className="text-slate-500 text-[10px] block">VIBRATION</span>
                      <span className={`font-bold ${machine.vibration > machine.vibrationThreshold ? 'text-rose-400' : 'text-slate-200'}`}>
                        {machine.vibration.toFixed(1)} mm/s
                      </span>
                    </div>
                  </div>

                  {machine.activeDualSolution && (
                    <div className="pt-2 flex items-center justify-between text-[11px] text-cyan-400">
                      <span className="flex items-center gap-1 font-semibold">
                        <Sparkles size={12} /> Dual AI Ready
                      </span>
                      <span className="font-mono text-[10px] underline">Inspect Options →</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
