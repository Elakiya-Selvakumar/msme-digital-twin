import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Sparkles,
  Cpu,
  ShieldCheck,
  Activity,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const { t } = useLanguage();

  // Interactive ROI Calculator State
  const [machineCount, setMachineCount] = useState(8);
  const [hourlyDowntimeCostINR, setHourlyDowntimeCostINR] = useState(15000); // 15,000 INR per hour
  const [avgUnplannedBreakdownsPerYear, setAvgUnplannedBreakdownsPerYear] = useState(12);

  // ROI formulas
  const annualUnplannedLoss = machineCount * (hourlyDowntimeCostINR * 4.5 * avgUnplannedBreakdownsPerYear);
  const projectedLossPrevented = Math.round(annualUnplannedLoss * 0.82); // 82% failure elimination

  return (
    <div className="min-h-screen bg-[#080C14] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="text-center relative z-10 space-y-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold tracking-wider animate-pulse">
            <Sparkles size={14} />
            NEXT-GEN INDUSTRY 4.0 FOR SMALL & MEDIUM ENTERPRISES
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Digital Twin-Based <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              MSME Machine Management
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
            "{t.tagline}"
          </p>

          <p className="text-sm text-slate-400 max-w-2xl mx-auto">
            Eliminate catastrophic shop floor failures with real-time IoT digital twins, predictive vibration/temperature analytics, and our revolutionary <strong>Dual AI-Based Solution Engine</strong>.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={onEnterApp}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-500/25 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Launch Live Digital Twin Platform</span>
              <ArrowRight size={16} />
            </button>

            <a
              href="#roi-calculator"
              className="px-6 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm transition-all"
            >
              Calculate MSME Loss Savings
            </a>
          </div>
        </div>

        {/* Hero Interactive Digital Twin Showcase Preview */}
        <div className="mt-14 relative z-10 glass-card rounded-3xl border border-cyan-500/30 p-6 sm:p-8 shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
                Digital Twin Concept Explained
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Live Sensor Telemetry Mirrored in a Digital World
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Small and medium manufacturing enterprises frequently suffer sudden losses because machines fail without early warning. Our platform builds a dynamic <strong>Digital Twin</strong> for every CNC, press, lathe, and compressor.
              </p>

              <div className="space-y-2.5 pt-2">
                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <div className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 shrink-0">
                    <Activity size={16} />
                  </div>
                  <div>
                    <strong className="text-white">Real-Time Sensor Telemetry:</strong> Continuous monitoring of Vibration RMS, Temperature, RPM, and Load.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400 shrink-0">
                    <Cpu size={16} />
                  </div>
                  <div>
                    <strong className="text-white">Predictive AI Health Scoring:</strong> Predicts bearing failure, thermal runaway, and mechanical strain hours ahead.
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs text-slate-300">
                  <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <strong className="text-white">Dual AI Decision Support:</strong> Instantly compares Immediate Maintenance vs. Dynamic Workload Continuity.
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Schematic Box */}
            <div className="lg:col-span-6 bg-slate-950/80 rounded-2xl border border-slate-800 p-5 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between font-mono text-xs text-cyan-400 pb-2 border-b border-slate-800">
                <span>SIMULATED CNC-5AXIS-01 TWIN</span>
                <span className="text-emerald-400">STATUS: LIVE STREAMING</span>
              </div>

              <div className="grid grid-cols-3 gap-2 font-mono text-center text-xs">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">TEMP</span>
                  <span className="text-amber-400 font-bold text-sm">79.4 °C</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">VIBRATION</span>
                  <span className="text-rose-400 font-bold text-sm">3.8 mm/s</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 text-[10px] block">HEALTH</span>
                  <span className="text-white font-bold text-sm">68%</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-gradient-to-r from-rose-950/40 to-cyan-950/40 border border-rose-500/30 text-xs space-y-1">
                <div className="flex items-center justify-between text-rose-400 font-bold">
                  <span>HIGH RISK DETECTED</span>
                  <span>CONFIDENCE 74%</span>
                </div>
                <p className="text-slate-300 text-[11px]">
                  Dual AI Engine has auto-generated 2 practical options: <strong>Immediate Overhaul</strong> or <strong>Shift 80% load to M-04</strong>.
                </p>
              </div>

              <button
                onClick={onEnterApp}
                className="w-full py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <span>Test Live Decision Workflow</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Workflow Step-by-Step */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/60">
        <div className="text-center space-y-2 mb-12">
          <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
            End-to-End Operational Pipeline
          </span>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            How The Platform Protects Your MSME
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'IoT Sensor Stream',
              desc: 'Vibration, temperature, RPM, and acoustic sensors continuously broadcast telemetry to the cloud gateway.'
            },
            {
              step: '02',
              title: 'Digital Twin Model',
              desc: 'Real-time multi-physics rendering mirrors thermal gradient and harmonic stresses on each component.'
            },
            {
              step: '03',
              title: 'Predictive Risk Alert',
              desc: 'Machine learning algorithms detect micro-pitting and thermal runaway hours before sudden breakdown.'
            },
            {
              step: '04',
              title: 'Dual AI Recommendation',
              desc: 'Generates two practical choices (Immediate Maintenance vs. Production Continuity) with cost & downtime analytics.'
            }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3 relative group hover:border-cyan-500/40 transition-all">
              <span className="text-3xl font-bold font-mono text-cyan-500/40 group-hover:text-cyan-400 transition-colors">
                {item.step}
              </span>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive MSME ROI & Loss Prevention Calculator */}
      <section id="roi-calculator" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/60">
        <div className="glass-card rounded-3xl border border-purple-500/30 p-8 relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
            <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">
              MSME Financial Loss Calculator
            </span>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Estimate Your Factory's Downtime Savings
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Calculate how much revenue your factory preserves by preventing unexpected machine breakdowns.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Sliders */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-slate-300">Total Production Machines:</span>
                  <span className="text-cyan-400 font-bold">{machineCount} Machines</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="50"
                  value={machineCount}
                  onChange={e => setMachineCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-slate-300">Estimated Hourly Downtime Loss:</span>
                  <span className="text-cyan-400 font-bold">₹{hourlyDowntimeCostINR.toLocaleString('en-IN')}/hr</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="100000"
                  step="5000"
                  value={hourlyDowntimeCostINR}
                  onChange={e => setHourlyDowntimeCostINR(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-2">
                  <span className="text-slate-300">Unplanned Breakdowns / Year:</span>
                  <span className="text-cyan-400 font-bold">{avgUnplannedBreakdownsPerYear} Events</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="30"
                  value={avgUnplannedBreakdownsPerYear}
                  onChange={e => setAvgUnplannedBreakdownsPerYear(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            </div>

            {/* Savings Result Card */}
            <div className="lg:col-span-6 bg-slate-950/90 rounded-2xl border border-purple-500/40 p-6 text-center space-y-4 shadow-xl">
              <span className="text-xs font-mono text-purple-300 font-semibold uppercase">
                Projected Annual Loss Prevented
              </span>

              <div className="space-y-1">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-purple-400 font-mono">
                  ₹{projectedLossPrevented.toLocaleString('en-IN')}
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  (~ ${(projectedLossPrevented / 85).toLocaleString('en-US', { maximumFractionDigits: 0 })} USD Saved Annually)
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-slate-800">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">Downtime Reduced</span>
                  <span className="text-emerald-400 font-bold text-sm">~82%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 text-[10px] block">Payback Period</span>
                  <span className="text-cyan-400 font-bold text-sm">&lt; 35 Days</span>
                </div>
              </div>

              <button
                onClick={onEnterApp}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold text-xs font-mono transition-all shadow-lg"
              >
                Protect My Machines Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-800 text-center text-xs text-slate-500 font-mono">
        <p>Digital Twin MSME Management Platform © 2026 • AI-Powered Machine Reliability</p>
      </footer>
    </div>
  );
};
