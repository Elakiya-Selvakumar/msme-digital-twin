import React from 'react';
import { useMachines } from '../../context/MachineContext';
import { StatusBadge } from '../common/StatusBadge';
import { Building2, Navigation, ArrowRight } from 'lucide-react';

export const FactoryFloorPlan: React.FC = () => {
  const { machines, selectedMachineId, setSelectedMachineId } = useMachines();

  return (
    <div className="glass-card rounded-2xl border border-slate-800 p-6 relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
            <Building2 className="text-cyan-400" size={20} />
            Live Factory Floor Digital Twin Layout
          </h3>
          <p className="text-xs text-slate-400">
            Real-time visual map of shop bays, machine health halos, and dynamic workload routing
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-sm" />
            <span className="text-slate-300">Healthy</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm" />
            <span className="text-slate-300">Warning</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <span className="text-rose-400 font-bold">High/Critical</span>
          </div>
        </div>
      </div>

      {/* Interactive SVG Floor Map */}
      <div className="relative w-full h-[320px] bg-[#0A0E17] rounded-xl border border-slate-800/80 p-4 flex items-center justify-center overflow-hidden">
        <svg viewBox="0 0 800 360" className="w-full h-full select-none">
          {/* Floor grid */}
          <pattern id="floorGrid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          </pattern>
          <rect width="800" height="360" fill="url(#floorGrid)" />

          {/* BAY 1: Precision Machining */}
          <rect x="20" y="20" width="360" height="150" rx="8" fill="#111827" fillOpacity="0.6" stroke="#334155" strokeWidth="1.5" />
          <text x="35" y="42" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
            BAY 1: PRECISION MACHINING & TURNING CELL
          </text>

          {/* BAY 2: Heavy Forming */}
          <rect x="420" y="20" width="360" height="150" rx="8" fill="#111827" fillOpacity="0.6" stroke="#334155" strokeWidth="1.5" />
          <text x="435" y="42" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
            BAY 2: HEAVY FORMING & STAMPING CELL
          </text>

          {/* BAY 3: Injection Molding */}
          <rect x="20" y="190" width="360" height="150" rx="8" fill="#111827" fillOpacity="0.6" stroke="#334155" strokeWidth="1.5" />
          <text x="35" y="212" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
            BAY 3: PLASTICS & INJECTION MOLDING
          </text>

          {/* BAY 4: Utility Room */}
          <rect x="420" y="190" width="360" height="150" rx="8" fill="#111827" fillOpacity="0.6" stroke="#334155" strokeWidth="1.5" />
          <text x="435" y="212" fill="#38BDF8" fontSize="11" fontWeight="bold" fontFamily="monospace">
            BAY 4: UTILITY & COMPRESSOR PLANT
          </text>

          {/* Central Main Aisle Route */}
          <line x1="390" y1="10" x2="390" y2="350" stroke="#1E293B" strokeWidth="8" strokeDasharray="10,6" />
          <line x1="10" y1="180" x2="790" y2="180" stroke="#1E293B" strokeWidth="8" strokeDasharray="10,6" />

          {/* DYNAMIC WORKLOAD REALLOCATION ARROW (M-01/M-03 to M-04) */}
          <path
            d="M 120,120 Q 200,180 120,260"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="2.5"
            strokeDasharray="6,4"
            opacity="0.85"
          >
            <animate attributeName="stroke-dashoffset" values="0;-20" dur="1.2s" repeatCount="indefinite" />
          </path>
          <text x="180" y="195" fill="#00E5FF" fontSize="10" fontWeight="bold" fontFamily="monospace">
            AI Workload Shift Route ⚡
          </text>

          {/* MACHINE NODES */}
          {/* M-01 (CNC Milling) */}
          {(() => {
            const m = machines.find(x => x.id === 'M-01');
            const isSel = selectedMachineId === 'M-01';
            const isCrit = m?.status === 'Critical';
            const isHigh = m?.status === 'High Risk';
            const haloColor = isCrit ? '#F43F5E' : isHigh ? '#F59E0B' : '#10B981';

            return (
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedMachineId('M-01')}
                transform="translate(80, 70)"
              >
                {/* Glow Halo */}
                <circle cx="45" cy="40" r="38" fill={haloColor} fillOpacity={isSel ? 0.35 : 0.15} stroke={haloColor} strokeWidth={isSel ? 2 : 1} />
                <rect x="10" y="15" width="70" height="50" rx="6" fill="#1E293B" stroke={isSel ? '#00E5FF' : '#475569'} strokeWidth="2" />
                <text x="45" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  M-01 CNC
                </text>
                <text x="45" y="52" textAnchor="middle" fill={haloColor} fontSize="9" fontFamily="monospace">
                  {m?.temperature.toFixed(0)}°C | {m?.healthScore}%
                </text>
              </g>
            );
          })()}

          {/* M-03 (Precision Lathe) */}
          {(() => {
            const m = machines.find(x => x.id === 'M-03');
            const isSel = selectedMachineId === 'M-03';
            const isCrit = m?.status === 'Critical';
            const isHigh = m?.status === 'High Risk';
            const haloColor = isCrit ? '#F43F5E' : isHigh ? '#F59E0B' : '#10B981';

            return (
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedMachineId('M-03')}
                transform="translate(240, 70)"
              >
                <circle cx="45" cy="40" r="38" fill={haloColor} fillOpacity={isSel ? 0.35 : 0.15} stroke={haloColor} strokeWidth={isSel ? 2 : 1}>
                  {isCrit && <animate attributeName="r" values="35;45;35" dur="1s" repeatCount="indefinite" />}
                </circle>
                <rect x="10" y="15" width="70" height="50" rx="6" fill="#1E293B" stroke={isSel ? '#00E5FF' : '#475569'} strokeWidth="2" />
                <text x="45" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  M-03 LATHE
                </text>
                <text x="45" y="52" textAnchor="middle" fill={haloColor} fontSize="9" fontFamily="monospace">
                  {m?.vibration.toFixed(1)}mm/s | {m?.healthScore}%
                </text>
              </g>
            );
          })()}

          {/* M-02 (Hydraulic Press) */}
          {(() => {
            const m = machines.find(x => x.id === 'M-02');
            const isSel = selectedMachineId === 'M-02';
            const haloColor = m?.status === 'Normal' ? '#10B981' : '#F59E0B';

            return (
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedMachineId('M-02')}
                transform="translate(540, 70)"
              >
                <circle cx="45" cy="40" r="38" fill={haloColor} fillOpacity={isSel ? 0.35 : 0.15} stroke={haloColor} strokeWidth={isSel ? 2 : 1} />
                <rect x="10" y="15" width="70" height="50" rx="6" fill="#1E293B" stroke={isSel ? '#00E5FF' : '#475569'} strokeWidth="2" />
                <text x="45" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  M-02 PRESS
                </text>
                <text x="45" y="52" textAnchor="middle" fill={haloColor} fontSize="9" fontFamily="monospace">
                  {m?.temperature.toFixed(0)}°C | {m?.healthScore}%
                </text>
              </g>
            );
          })()}

          {/* M-04 (Injection Molder) */}
          {(() => {
            const m = machines.find(x => x.id === 'M-04');
            const isSel = selectedMachineId === 'M-04';
            const haloColor = m?.status === 'Normal' ? '#10B981' : '#F59E0B';

            return (
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedMachineId('M-04')}
                transform="translate(80, 240)"
              >
                <circle cx="45" cy="40" r="38" fill={haloColor} fillOpacity={isSel ? 0.35 : 0.15} stroke={haloColor} strokeWidth={isSel ? 2 : 1} />
                <rect x="10" y="15" width="70" height="50" rx="6" fill="#1E293B" stroke={isSel ? '#00E5FF' : '#475569'} strokeWidth="2" />
                <text x="45" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  M-04 MOLD
                </text>
                <text x="45" y="52" textAnchor="middle" fill={haloColor} fontSize="9" fontFamily="monospace">
                  {m?.healthScore}% (Backup)
                </text>
              </g>
            );
          })()}

          {/* M-05 (Compressor) */}
          {(() => {
            const m = machines.find(x => x.id === 'M-05');
            const isSel = selectedMachineId === 'M-05';
            const haloColor = m?.status === 'Normal' ? '#10B981' : '#F59E0B';

            return (
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedMachineId('M-05')}
                transform="translate(480, 240)"
              >
                <circle cx="45" cy="40" r="38" fill={haloColor} fillOpacity={isSel ? 0.35 : 0.15} stroke={haloColor} strokeWidth={isSel ? 2 : 1} />
                <rect x="10" y="15" width="70" height="50" rx="6" fill="#1E293B" stroke={isSel ? '#00E5FF' : '#475569'} strokeWidth="2" />
                <text x="45" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  M-05 COMP
                </text>
                <text x="45" y="52" textAnchor="middle" fill={haloColor} fontSize="9" fontFamily="monospace">
                  {m?.healthScore}% (Warn)
                </text>
              </g>
            );
          })()}

          {/* M-06 (Feed Pump) */}
          {(() => {
            const m = machines.find(x => x.id === 'M-06');
            const isSel = selectedMachineId === 'M-06';
            const haloColor = '#10B981';

            return (
              <g
                className="cursor-pointer group"
                onClick={() => setSelectedMachineId('M-06')}
                transform="translate(620, 240)"
              >
                <circle cx="45" cy="40" r="38" fill={haloColor} fillOpacity={isSel ? 0.35 : 0.15} stroke={haloColor} strokeWidth={isSel ? 2 : 1} />
                <rect x="10" y="15" width="70" height="50" rx="6" fill="#1E293B" stroke={isSel ? '#00E5FF' : '#475569'} strokeWidth="2" />
                <text x="45" y="36" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontWeight="bold" fontFamily="monospace">
                  M-06 PUMP
                </text>
                <text x="45" y="52" textAnchor="middle" fill={haloColor} fontSize="9" fontFamily="monospace">
                  {m?.healthScore}% (Normal)
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>Click any machine node to load its real-time telemetry stream & twin.</span>
        <span className="text-cyan-400 font-mono flex items-center gap-1">
          Active Focused Node: {selectedMachineId} <ArrowRight size={13} />
        </span>
      </div>
    </div>
  );
};
