import React, { useState } from 'react';
import { useMachines } from '../../context/MachineContext';
import { useLanguage } from '../../context/LanguageContext';
import {
  Play,
  Pause,
  RotateCcw,
  Flame,
  Activity,
  Sliders,
  ChevronUp,
  ChevronDown,
  Sparkles,
  Zap
} from 'lucide-react';

export const ScenarioSimulator: React.FC = () => {
  const {
    machines,
    selectedMachineId,
    setSelectedMachineId,
    selectedMachine,
    isSimulating,
    setIsSimulating,
    updateMachineTelemetry,
    applyPresetScenario,
    resetAllToNormal
  } = useMachines();

  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {/* Floating Toggle Pill */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white font-mono text-xs font-bold shadow-xl shadow-cyan-500/20 border border-cyan-400/30 hover:scale-105 active:scale-95 transition-all"
      >
        <Sparkles size={15} className="animate-spin" style={{ animationDuration: '6s' }} />
        <span>⚡ IoT Fault Injector & Simulator</span>
        {isOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
      </button>

      {/* Expanded Control Console */}
      {isOpen && (
        <div className="absolute bottom-14 right-0 w-96 glass-card rounded-2xl border border-cyan-500/40 p-5 shadow-2xl backdrop-blur-xl animate-fadeIn space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sliders size={14} className="text-cyan-400" />
                Live Telemetry Simulator
              </h4>
              <p className="text-[10px] text-slate-400">Inject live anomalies to test Dual AI recommendations</p>
            </div>

            {/* Sim Loop Play/Pause */}
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`p-1.5 rounded-lg border text-xs font-mono flex items-center gap-1 transition-colors ${
                isSimulating
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
              }`}
              title={isSimulating ? 'Pause IoT Tick Loop' : 'Resume IoT Tick Loop'}
            >
              {isSimulating ? <Pause size={13} /> : <Play size={13} />}
              <span>{isSimulating ? 'LIVE TICK' : 'PAUSED'}</span>
            </button>
          </div>

          {/* Quick Scenario Presets */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-slate-300">Quick Test Scenarios:</p>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
              <button
                onClick={() => applyPresetScenario('normal')}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-slate-800 hover:border-emerald-500/40 text-left transition-all flex items-center gap-1.5"
              >
                <RotateCcw size={12} />
                <span>1. All Normal</span>
              </button>

              <button
                onClick={() => applyPresetScenario('cnc_overheat')}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-orange-400 border border-slate-800 hover:border-orange-500/40 text-left transition-all flex items-center gap-1.5"
              >
                <Flame size={12} />
                <span>2. CNC Overheat</span>
              </button>

              <button
                onClick={() => applyPresetScenario('hydraulic_vibration')}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 hover:border-rose-500/40 text-left transition-all flex items-center gap-1.5"
              >
                <Activity size={12} />
                <span>3. Lathe Critical</span>
              </button>

              <button
                onClick={() => applyPresetScenario('injection_drift')}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-400 border border-slate-800 hover:border-amber-500/40 text-left transition-all flex items-center gap-1.5"
              >
                <Zap size={12} />
                <span>4. Molder Drift</span>
              </button>
            </div>
          </div>

          {/* Machine Selector for Manual Sliders */}
          <div className="space-y-1.5 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-slate-300">Target Machine:</label>
              <select
                value={selectedMachineId}
                onChange={e => setSelectedMachineId(e.target.value)}
                className="bg-slate-900 text-white text-xs border border-slate-800 rounded px-2 py-1 focus:outline-none focus:border-cyan-500"
              >
                {machines.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.code} - {m.name.slice(0, 18)}
                  </option>
                ))}
              </select>
            </div>

            {selectedMachine && (
              <div className="space-y-2.5 pt-1">
                {/* Temperature Slider */}
                <div>
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-slate-400">Temperature:</span>
                    <span className={selectedMachine.temperature > selectedMachine.tempThreshold ? 'text-rose-400 font-bold' : 'text-cyan-400'}>
                      {selectedMachine.temperature.toFixed(1)} °C
                    </span>
                  </div>
                  <input
                    type="range"
                    min="35"
                    max="110"
                    step="0.5"
                    value={selectedMachine.temperature}
                    onChange={e =>
                      updateMachineTelemetry(selectedMachine.id, {
                        temperature: parseFloat(e.target.value)
                      })
                    }
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>

                {/* Vibration Slider */}
                <div>
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-slate-400">Vibration RMS:</span>
                    <span className={selectedMachine.vibration > selectedMachine.vibrationThreshold ? 'text-rose-400 font-bold' : 'text-cyan-400'}>
                      {selectedMachine.vibration.toFixed(1)} mm/s
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="10.0"
                    step="0.1"
                    value={selectedMachine.vibration}
                    onChange={e =>
                      updateMachineTelemetry(selectedMachine.id, {
                        vibration: parseFloat(e.target.value)
                      })
                    }
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
