import React, { useState } from 'react';
import { useMachines } from '../context/MachineContext';
import { useLanguage } from '../context/LanguageContext';
import { StatusBadge } from '../components/common/StatusBadge';
import { SensorGauge } from '../components/common/SensorGauge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Tooltip
} from 'recharts';
import {
  Activity,
  Search,
  Filter,
  Cpu,
  Sparkles
} from 'lucide-react';

interface MonitoringPageProps {
  onSelectMachine: (id: string) => void;
  onNavigate: (page: string) => void;
}

export const MonitoringPage: React.FC<MonitoringPageProps> = ({
  onSelectMachine,
  onNavigate
}) => {
  const { machines } = useMachines();
  const { t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBay, setSelectedBay] = useState<string>('all');
  const [selectedRisk, setSelectedRisk] = useState<string>('all');

  const filteredMachines = machines.filter(m => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.type.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBay = selectedBay === 'all' || m.bay.toLowerCase().includes(selectedBay.toLowerCase());
    const matchesRisk = selectedRisk === 'all' || m.status.toLowerCase() === selectedRisk.toLowerCase();

    return matchesSearch && matchesBay && matchesRisk;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header & Filter Controls */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Activity className="text-cyan-400" size={22} />
              Real-Time Sensor Telemetry Hub
            </h2>
            <p className="text-xs text-slate-400">
              Live multi-channel IoT streaming data with instantaneous anomaly detection
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search by ID, name, bay..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 pl-9 font-sans"
            />
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80 text-xs font-mono">
          <span className="text-slate-500 flex items-center gap-1">
            <Filter size={13} /> Filter Bay:
          </span>
          {['all', 'Bay 1', 'Bay 2', 'Bay 3', 'Bay 4'].map(bay => (
            <button
              key={bay}
              onClick={() => setSelectedBay(bay)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                selectedBay === bay
                  ? 'bg-cyan-500 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {bay === 'all' ? 'All Bays' : bay}
            </button>
          ))}

          <div className="h-4 w-px bg-slate-800 mx-1 hidden sm:block" />

          <span className="text-slate-500">Status:</span>
          {['all', 'Normal', 'Warning', 'High Risk', 'Critical'].map(risk => (
            <button
              key={risk}
              onClick={() => setSelectedRisk(risk)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                selectedRisk === risk
                  ? 'bg-purple-600 text-white font-bold'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {risk === 'all' ? 'All Statuses' : risk}
            </button>
          ))}
        </div>
      </div>

      {/* Machine Cards Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredMachines.map(machine => {
          const isHigh = machine.status === 'High Risk' || machine.status === 'Critical';

          return (
            <div
              key={machine.id}
              className={`glass-card rounded-2xl border p-6 transition-all duration-300 flex flex-col justify-between ${
                isHigh
                  ? 'border-rose-500/50 shadow-[0_0_25px_rgba(244,63,94,0.12)]'
                  : 'border-slate-800 hover:border-cyan-500/40'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                        {machine.code}
                      </span>
                      <span className="text-xs text-slate-400">{machine.type}</span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-1">{machine.name}</h3>
                    <p className="text-xs text-slate-400">{machine.bay}</p>
                  </div>

                  <StatusBadge status={machine.status} size="md" />
                </div>

                {/* Sensor Gauges Row */}
                <div className="grid grid-cols-3 gap-2 py-3 bg-slate-950/60 rounded-xl border border-slate-800/80 mb-4">
                  <SensorGauge
                    label={t.parameters.temperature}
                    value={machine.temperature}
                    unit="°C"
                    min={20}
                    max={110}
                    threshold={machine.tempThreshold}
                    size={110}
                    type="temperature"
                  />

                  <SensorGauge
                    label={t.parameters.vibration}
                    value={machine.vibration}
                    unit="mm/s"
                    min={0}
                    max={10}
                    threshold={machine.vibrationThreshold}
                    size={110}
                    type="vibration"
                  />

                  <SensorGauge
                    label={t.parameters.healthScore}
                    value={machine.healthScore}
                    unit="%"
                    min={0}
                    max={100}
                    size={110}
                    type="health"
                  />
                </div>

                {/* Real-time Mini Telemetry Sparkline Chart */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs font-mono text-slate-400 mb-1">
                    <span>Live Temperature & Vibration Trend</span>
                    <span>15-Minute Rolling Stream</span>
                  </div>
                  <div className="h-20 bg-slate-950/80 rounded-xl border border-slate-800 p-1">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={machine.telemetryHistory}>
                        <defs>
                          <linearGradient id={`tempGrad-${machine.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Tooltip
                          contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                        />
                        <Area
                          type="monotone"
                          dataKey="temp"
                          stroke="#00E5FF"
                          fillOpacity={1}
                          fill={`url(#tempGrad-${machine.id})`}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Failure Prediction & AI Diagnostic Callout */}
                <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono mb-4 space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Predicted Risk:</span>
                    <span className={isHigh ? 'text-rose-400 font-bold' : 'text-slate-200'}>
                      {machine.failurePrediction}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Remaining Useful Life (RUL):</span>
                    <span className="text-cyan-300 font-bold">~{machine.estimatedTimeToFailureHours} Hours</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                <button
                  onClick={() => {
                    onSelectMachine(machine.id);
                    onNavigate('machine-detail');
                  }}
                  className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-cyan-500/40 text-xs font-medium font-mono transition-all flex items-center justify-center gap-1.5"
                >
                  <Cpu size={14} className="text-cyan-400" />
                  <span>Inspect 3D Digital Twin</span>
                </button>

                {machine.activeDualSolution && (
                  <button
                    onClick={() => {
                      onSelectMachine(machine.id);
                      onNavigate('ai-solutions');
                    }}
                    className="flex-1 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold font-mono transition-all shadow-md shadow-cyan-500/20 flex items-center justify-center gap-1.5"
                  >
                    <Sparkles size={14} />
                    <span>View Dual AI Solutions</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
