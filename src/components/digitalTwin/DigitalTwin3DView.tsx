import React, { useState } from 'react';
import { Machine, MachineComponent } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { StatusBadge } from '../common/StatusBadge';
import { Eye, Zap, Activity, Thermometer, ShieldAlert, Cpu, Layers } from 'lucide-react';

interface DigitalTwin3DViewProps {
  machine: Machine;
  onSelectComponent?: (comp: MachineComponent) => void;
}

export const DigitalTwin3DView: React.FC<DigitalTwin3DViewProps> = ({
  machine,
  onSelectComponent
}) => {
  const { t } = useLanguage();
  const [activeLayer, setActiveLayer] = useState<'all' | 'thermal' | 'vibration' | 'mechanical'>('all');
  const [selectedComp, setSelectedComp] = useState<MachineComponent | null>(machine.components[0] || null);

  // Compute dynamic colors and animation rates from live telemetry
  const isHighRisk = machine.status === 'High Risk';
  const isCritical = machine.status === 'Critical';
  const tempRatio = Math.min(1.5, machine.temperature / machine.tempThreshold);
  const vibRatio = Math.min(2.5, machine.vibration / machine.vibrationThreshold);

  // Thermal color gradient based on temperature
  let thermalGlowColor = 'rgba(0, 229, 255, 0.25)';
  let thermalCoreColor = '#00E5FF';
  if (tempRatio > 1.1) {
    thermalGlowColor = 'rgba(244, 63, 94, 0.7)';
    thermalCoreColor = '#F43F5E';
  } else if (tempRatio > 0.9) {
    thermalGlowColor = 'rgba(245, 158, 11, 0.5)';
    thermalCoreColor = '#F59E0B';
  }

  // Animation pulse duration based on vibration speed
  const vibPulseSpeed = Math.max(0.4, 2.5 - vibRatio * 0.8);

  const handleComponentClick = (comp: MachineComponent) => {
    setSelectedComp(comp);
    if (onSelectComponent) onSelectComponent(comp);
  };

  return (
    <div className="glass-card rounded-2xl border border-slate-800 p-6 relative overflow-hidden">
      {/* Background Holographic Grid Effect */}
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />

      {/* Top Header & Layer Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <Cpu className="text-cyan-400" size={20} />
              Digital Twin 3D Telemetry Model
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-800/60">
              {machine.code}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Interactive real-time multi-physics simulation rendered at 60 FPS
          </p>
        </div>

        {/* View Mode Layer Switcher */}
        <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveLayer('all')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeLayer === 'all'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers size={13} />
            Composite
          </button>
          <button
            onClick={() => setActiveLayer('thermal')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeLayer === 'thermal'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Thermometer size={13} />
            Thermal IR
          </button>
          <button
            onClick={() => setActiveLayer('vibration')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeLayer === 'vibration'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity size={13} />
            Vibration Waves
          </button>
          <button
            onClick={() => setActiveLayer('mechanical')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all flex items-center gap-1.5 ${
              activeLayer === 'mechanical'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap size={13} />
            Mechanical
          </button>
        </div>
      </div>

      {/* Main Interactive Digital Twin Visualizer Stage */}
      <div className="relative w-full h-[380px] bg-gradient-to-b from-[#0B0F19] to-[#060911] rounded-xl border border-slate-800/80 flex items-center justify-center overflow-hidden">
        {/* Ambient Pulsing Halo based on machine status */}
        <div
          className="absolute w-72 h-72 rounded-full blur-3xl pointer-events-none transition-all duration-700"
          style={{
            background: thermalGlowColor,
            transform: 'scale(1.2)',
            opacity: isCritical ? 0.8 : isHighRisk ? 0.6 : 0.25
          }}
        />

        {/* HUD Scanner Reticle */}
        <div className="absolute top-3 left-3 text-[11px] font-mono text-cyan-400/80 bg-slate-950/70 backdrop-blur-md px-3 py-2 rounded-lg border border-cyan-900/40 space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>LIVE DIGITAL TWIN SYNC</span>
          </div>
          <div className="text-slate-400">LATENCY: 14ms | REFRESH: 1000ms</div>
          <div className="text-slate-400">SPINDLE SPEED: {machine.rpm} RPM</div>
          <div className="text-slate-400">POWER CONSUMPTION: {(machine.currentDraw * 0.58).toFixed(1)} kW</div>
        </div>

        <div className="absolute top-3 right-3">
          <StatusBadge status={machine.status} size="lg" />
        </div>

        {/* SVG 2.5D Machine Schematic Architecture */}
        <svg
          viewBox="0 0 600 360"
          className="w-full h-full max-h-[360px] drop-shadow-2xl select-none"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="chassisGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="50%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            <linearGradient id="thermalHeatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={thermalCoreColor} stopOpacity="0.85" />
              <stop offset="50%" stopColor={thermalCoreColor} stopOpacity="0.4" />
              <stop offset="100%" stopColor={thermalCoreColor} stopOpacity="0.05" />
            </linearGradient>

            <radialGradient id="spindleGlow">
              <stop offset="0%" stopColor={thermalCoreColor} stopOpacity="1" />
              <stop offset="60%" stopColor={thermalCoreColor} stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Machine Base & Floor Plate */}
          <polygon
            points="80,310 520,310 470,335 130,335"
            fill="#0F172A"
            stroke="#334155"
            strokeWidth="2"
          />
          {/* Floor grid accents */}
          <line x1="100" y1="310" x2="145" y2="335" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="200" y1="310" x2="225" y2="335" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="300" y1="310" x2="300" y2="335" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="400" y1="310" x2="375" y2="335" stroke="#1E293B" strokeWidth="1.5" />
          <line x1="500" y1="310" x2="455" y2="335" stroke="#1E293B" strokeWidth="1.5" />

          {/* Main CNC Cast Iron Machine Enclosure Body */}
          <rect
            x="140"
            y="90"
            width="320"
            height="215"
            rx="12"
            fill="url(#chassisGrad)"
            stroke={isCritical ? '#F43F5E' : isHighRisk ? '#F59E0B' : '#38BDF8'}
            strokeWidth={isCritical ? '3' : '1.5'}
            strokeDasharray={isCritical ? '6,3' : 'none'}
            className="transition-all duration-500"
          />

          {/* Glass Safety Viewing Window */}
          <rect
            x="170"
            y="115"
            width="260"
            height="150"
            rx="8"
            fill="#030712"
            stroke="#1E293B"
            strokeWidth="2"
          />

          {/* X/Y/Z Gantry Rail System */}
          <line x1="180" y1="130" x2="420" y2="130" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
          <line x1="180" y1="132" x2="420" y2="132" stroke="#94A3B8" strokeWidth="2" />

          {/* Spindle Carriage Assembly */}
          <g transform="translate(250, 125)">
            {/* Vibration Harmonic Ripple Rings */}
            {(activeLayer === 'all' || activeLayer === 'vibration') && (
              <g>
                <circle
                  cx="50"
                  cy="50"
                  r={25 + machine.vibration * 4}
                  fill="none"
                  stroke={isCritical ? '#F43F5E' : isHighRisk ? '#F59E0B' : '#00E5FF'}
                  strokeWidth="2"
                  strokeDasharray="4,4"
                  opacity="0.7"
                >
                  <animate
                    attributeName="r"
                    values={`20;${45 + machine.vibration * 5};65`}
                    dur={`${vibPulseSpeed}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.8;0.3;0"
                    dur={`${vibPulseSpeed}s`}
                    repeatCount="indefinite"
                  />
                </circle>

                <circle
                  cx="50"
                  cy="50"
                  r={35 + machine.vibration * 6}
                  fill="none"
                  stroke={isCritical ? '#F43F5E' : '#38BDF8'}
                  strokeWidth="1.5"
                  opacity="0.4"
                >
                  <animate
                    attributeName="r"
                    values={`30;${55 + machine.vibration * 6};80`}
                    dur={`${vibPulseSpeed}s`}
                    begin="0.25s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.6;0.1;0"
                    dur={`${vibPulseSpeed}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            )}

            {/* Thermal Infrared Heatmap Overlay */}
            {(activeLayer === 'all' || activeLayer === 'thermal') && (
              <rect
                x="20"
                y="5"
                width="60"
                height="80"
                rx="6"
                fill="url(#thermalHeatGrad)"
                filter="url(#glow)"
                className="transition-all duration-700"
              />
            )}

            {/* Spindle Motor Housing */}
            <rect
              x="25"
              y="10"
              width="50"
              height="45"
              rx="4"
              fill="#1E293B"
              stroke="#64748B"
              strokeWidth="2"
            />
            {/* Cooling Fin Lines */}
            <line x1="30" y1="18" x2="70" y2="18" stroke="#475569" strokeWidth="1.5" />
            <line x1="30" y1="24" x2="70" y2="24" stroke="#475569" strokeWidth="1.5" />
            <line x1="30" y1="30" x2="70" y2="30" stroke="#475569" strokeWidth="1.5" />
            <line x1="30" y1="36" x2="70" y2="36" stroke="#475569" strokeWidth="1.5" />

            {/* High-Speed Bearings Node */}
            <circle
              cx="50"
              cy="58"
              r="9"
              fill="#0F172A"
              stroke={thermalCoreColor}
              strokeWidth="3"
            />
            <circle cx="50" cy="58" r="4" fill={thermalCoreColor} />

            {/* Spindle Chuck & Endmill Tool */}
            <polygon points="42,67 58,67 54,85 46,85" fill="#94A3B8" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="50" y1="85" x2="50" y2="105" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round" />
            
            {/* Spinning Tool Motion Sparks / Coolant Mist */}
            <circle
              cx="50"
              cy="105"
              r="6"
              fill={thermalCoreColor}
              opacity="0.8"
            >
              <animate attributeName="r" values="3;7;3" dur="0.3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.9;0.3;0.9" dur="0.3s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* Machining Work Table & Clamped Billet */}
          <rect x="220" y="240" width="160" height="20" rx="2" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
          <rect x="270" y="228" width="60" height="12" rx="2" fill="#0284C7" stroke="#38BDF8" strokeWidth="1" />

          {/* Coolant Feed Lines */}
          <path
            d="M 180,180 Q 220,185 245,215"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="3"
            strokeDasharray="6,4"
            opacity="0.8"
          >
            <animate attributeName="stroke-dashoffset" values="0;-20" dur="1s" repeatCount="indefinite" />
          </path>

          {/* INTERACTIVE COMPONENT HOTSPOTS */}
          {/* 1. Spindle Motor Hotspot */}
          <g
            className="cursor-pointer group"
            onClick={() => handleComponentClick(machine.components[0])}
          >
            <circle cx="300" cy="150" r="14" fill="#00E5FF" fillOpacity="0.2" stroke="#00E5FF" strokeWidth="2" className="group-hover:scale-125 transition-transform" />
            <circle cx="300" cy="150" r="5" fill="#00E5FF" />
            <text x="300" y="130" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="bold" fontFamily="monospace">
              HOTSPOT: SPINDLE MOTOR ({machine.temperature.toFixed(0)}°C)
            </text>
          </g>

          {/* 2. Ceramic Bearings Hotspot */}
          <g
            className="cursor-pointer group"
            onClick={() => handleComponentClick(machine.components[1] || machine.components[0])}
          >
            <circle cx="300" cy="183" r="12" fill={thermalCoreColor} fillOpacity="0.25" stroke={thermalCoreColor} strokeWidth="2" />
            <circle cx="300" cy="183" r="4" fill={thermalCoreColor} />
            <text x="360" y="195" textAnchor="start" fill="#CBD5E1" fontSize="10" fontFamily="monospace">
              BEARINGS ({machine.vibration.toFixed(1)} mm/s)
            </text>
          </g>

          {/* 3. Coolant Pump Hotspot */}
          <g
            className="cursor-pointer group"
            onClick={() => handleComponentClick(machine.components[3] || machine.components[0])}
          >
            <circle cx="180" cy="265" r="10" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.5" />
            <circle cx="180" cy="265" r="3" fill="#10B981" />
            <text x="140" y="285" textAnchor="middle" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              COOLANT SYSTEM
            </text>
          </g>
        </svg>

        {/* Bottom Health & Anomaly Overlay Bar */}
        <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Health Index:</span>
              <span className={`text-sm font-bold font-mono ${machine.healthScore < 50 ? 'text-rose-400' : machine.healthScore < 75 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {machine.healthScore}%
              </span>
            </div>
            <div className="h-4 w-px bg-slate-800" />
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Degradation Risk:</span>
              <span className="text-sm font-bold font-mono text-cyan-400">
                {machine.failureProbability}%
              </span>
            </div>
            <div className="h-4 w-px bg-slate-800" />
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Failure Window:</span>
              <span className={`text-sm font-bold font-mono ${machine.estimatedTimeToFailureHours < 3 ? 'text-rose-400 font-extrabold' : 'text-slate-300'}`}>
                ~{machine.estimatedTimeToFailureHours} hours
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-400 font-mono">
            {machine.operatingCondition}
          </div>
        </div>
      </div>

      {/* Selected Component Micro-Inspector Card */}
      {selectedComp && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/90 border border-cyan-900/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wide">
                Inspecting Component:
              </span>
              <h4 className="text-sm font-bold text-white">{selectedComp.name}</h4>
              <StatusBadge status={selectedComp.status} size="sm" />
            </div>
            <p className="text-xs text-slate-300">{selectedComp.details}</p>
          </div>

          <div className="flex items-center gap-4 shrink-0 font-mono text-xs">
            <div className="text-right">
              <p className="text-slate-400">Component Health</p>
              <p className={`font-bold ${selectedComp.health < 60 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {selectedComp.health}%
              </p>
            </div>
            <div className="text-right">
              <p className="text-slate-400">Measured Temp</p>
              <p className="text-white font-bold">{selectedComp.temp.toFixed(1)}°C</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
