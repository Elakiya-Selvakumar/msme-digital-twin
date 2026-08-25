import React, { useState } from 'react';
import { useMachines } from '../context/MachineContext';
import { useLanguage } from '../context/LanguageContext';
import { DigitalTwin3DView } from '../components/digitalTwin/DigitalTwin3DView';
import { SensorGauge } from '../components/common/SensorGauge';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine
} from 'recharts';
import {
  Sparkles,
  ArrowRight,
  BarChart2
} from 'lucide-react';

interface MachineDetailPageProps {
  onNavigate: (page: string) => void;
}

export const MachineDetailPage: React.FC<MachineDetailPageProps> = ({ onNavigate }) => {
  const { machines, selectedMachineId, setSelectedMachineId, selectedMachine } = useMachines();
  const { t } = useLanguage();
  const [activeChartTab, setActiveChartTab] = useState<'temp' | 'fft'>('temp');

  if (!selectedMachine) return null;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Machine Selector Header Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {machines.map(m => {
          const isSelected = m.id === selectedMachineId;
          const isHigh = m.status === 'High Risk' || m.status === 'Critical';

          return (
            <button
              key={m.id}
              onClick={() => setSelectedMachineId(m.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-500/25 to-blue-600/25 text-cyan-300 border border-cyan-400/60 shadow-md shadow-cyan-500/10'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isHigh ? 'bg-rose-500 animate-ping' : 'bg-emerald-400'}`} />
              <span>{m.code}</span>
              <span className="text-[10px] text-slate-500">({m.type})</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Digital Twin Visualizer */}
      <DigitalTwin3DView machine={selectedMachine} />

      {/* Sensor Gauges & Quick Telemetry Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-col items-center justify-center">
          <SensorGauge
            label={t.parameters.temperature}
            value={selectedMachine.temperature}
            unit="°C"
            max={110}
            threshold={selectedMachine.tempThreshold}
            size={120}
            type="temperature"
          />
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-col items-center justify-center">
          <SensorGauge
            label={t.parameters.vibration}
            value={selectedMachine.vibration}
            unit="mm/s"
            max={10}
            threshold={selectedMachine.vibrationThreshold}
            size={120}
            type="vibration"
          />
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-col items-center justify-center">
          <SensorGauge
            label={t.parameters.healthScore}
            value={selectedMachine.healthScore}
            unit="%"
            max={100}
            size={120}
            type="health"
          />
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-col items-center justify-center">
          <SensorGauge
            label="Machine Load"
            value={selectedMachine.loadPercentage}
            unit="%"
            max={100}
            size={120}
            type="generic"
          />
        </div>
      </div>

      {/* Live Timeseries Telemetry & FFT Vibration Spectrum */}
      <div className="glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <BarChart2 className="text-cyan-400" size={20} />
              Sensor Timeseries & Harmonic FFT Analysis
            </h3>
            <p className="text-xs text-slate-400">
              Diagnostic frequency domain spectrum and continuous thermal logs
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setActiveChartTab('temp')}
              className={`px-3 py-1 rounded-lg transition-all ${
                activeChartTab === 'temp' ? 'bg-cyan-500 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Thermal Timeseries
            </button>
            <button
              onClick={() => setActiveChartTab('fft')}
              className={`px-3 py-1 rounded-lg transition-all ${
                activeChartTab === 'fft' ? 'bg-purple-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Vibration FFT Spectrum
            </button>
          </div>
        </div>

        {/* Dynamic Chart Container */}
        <div className="h-72 bg-slate-950/70 rounded-xl border border-slate-800/80 p-3">
          <ResponsiveContainer width="100%" height="100%">
            {activeChartTab === 'temp' ? (
              <AreaChart data={selectedMachine.telemetryHistory}>
                <defs>
                  <linearGradient id="detailTempGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#00E5FF" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#64748B" tick={{ fill: '#64748B', fontSize: 11 }} />
                <YAxis stroke="#64748B" tick={{ fill: '#64748B', fontSize: 11 }} domain={[30, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
                <ReferenceLine
                  y={selectedMachine.tempThreshold}
                  label={{ value: 'Critical Threshold Limit', fill: '#F43F5E', fontSize: 10, position: 'top' }}
                  stroke="#F43F5E"
                  strokeDasharray="4 4"
                />
                <Area
                  type="monotone"
                  dataKey="temp"
                  name="Temperature (°C)"
                  stroke="#00E5FF"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#detailTempGrad)"
                />
              </AreaChart>
            ) : (
              <BarChart data={selectedMachine.fftSpectrum}>
                <XAxis dataKey="freq" stroke="#64748B" tick={{ fill: '#64748B', fontSize: 11 }} unit="Hz" />
                <YAxis stroke="#64748B" tick={{ fill: '#64748B', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
                <Bar dataKey="amplitude" name="Harmonic Velocity (mm/s)" fill="#A855F7" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dual AI Solution CTA Banner if anomaly exists */}
      {selectedMachine.activeDualSolution && (
        <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/80 via-slate-900 to-purple-950/80 border border-cyan-500/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase">
              AI Decision Ready For {selectedMachine.name}
            </span>
            <h4 className="text-base font-bold text-white">
              Two Operational Mitigation Plans Generated by Dual AI Engine
            </h4>
            <p className="text-xs text-slate-300">
              Compare <strong>Immediate Preventive Maintenance</strong> against <strong>Production Continuity Workload Shift</strong>.
            </p>
          </div>

          <button
            onClick={() => onNavigate('ai-solutions')}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/25 flex items-center gap-2 transition-all shrink-0"
          >
            <Sparkles size={15} />
            <span>Open Dual AI Decision Matrix</span>
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
};
