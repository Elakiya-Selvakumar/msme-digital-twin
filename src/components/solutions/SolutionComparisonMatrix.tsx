import React from 'react';
import { DualSolutions } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Tooltip
} from 'recharts';
import { Scale, IndianRupee, Clock, Zap, Shield, Check } from 'lucide-react';

interface SolutionComparisonMatrixProps {
  dualSolutions: DualSolutions;
}

export const SolutionComparisonMatrix: React.FC<SolutionComparisonMatrixProps> = ({
  dualSolutions
}) => {
  const { t } = useLanguage();
  const { option1, option2 } = dualSolutions;

  // Data for radar comparison
  const radarData = [
    { subject: 'Cost Efficiency', Opt1: 65, Opt2: 90, fullMark: 100 },
    { subject: 'Delivery Speed (SLA)', Opt1: 50, Opt2: 95, fullMark: 100 },
    { subject: 'Risk Elimination', Opt1: 99, Opt2: 85, fullMark: 100 },
    { subject: 'Machine Life Extension', Opt1: 95, Opt2: 70, fullMark: 100 },
    { subject: 'Operator Ease', Opt1: 75, Opt2: 88, fullMark: 100 },
  ];

  return (
    <div className="glass-card rounded-2xl border border-slate-800 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Scale className="text-cyan-400" size={20} />
        <h3 className="text-lg font-bold text-white tracking-tight">
          Executive Solution Trade-Off Matrix
        </h3>
      </div>
      <p className="text-xs text-slate-400 mb-6">
        Comparative multidimensional analysis between Immediate Maintenance vs. Workload Continuity
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Radar Chart */}
        <div className="lg:col-span-5 h-[260px] bg-slate-950/60 rounded-xl border border-slate-800/80 p-2">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
              <PolarGrid stroke="#334155" />
              <PolarAngleAxis dataKey="subject" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 10 }} />
              <PolarRadiusAxis stroke="#475569" angle={30} domain={[0, 100]} tick={false} />
              <Radar
                name="Option 1 (Maintenance)"
                dataKey="Opt1"
                stroke="#F43F5E"
                fill="#F43F5E"
                fillOpacity={0.35}
              />
              <Radar
                name="Option 2 (Continuity)"
                dataKey="Opt2"
                stroke="#00E5FF"
                fill="#00E5FF"
                fillOpacity={0.35}
              />
              <Legend
                wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                formatter={(val) => <span className="text-slate-300">{val}</span>}
              />
              <Tooltip
                contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Structured Comparison Table */}
        <div className="lg:col-span-7 overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="pb-3 font-sans font-semibold">Decision Vector</th>
                <th className="pb-3 text-rose-400 font-bold">Option 1: Maintenance</th>
                <th className="pb-3 text-cyan-400 font-bold">Option 2: Continuity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              <tr>
                <td className="py-2.5 font-sans font-medium text-slate-300">Estimated Expense</td>
                <td className="py-2.5 text-white font-bold">₹{option1.estimatedCostINR.toLocaleString('en-IN')}</td>
                <td className="py-2.5 text-emerald-400 font-bold">₹{option2.estimatedCostINR.toLocaleString('en-IN')}</td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans font-medium text-slate-300">Plant Downtime</td>
                <td className="py-2.5 text-rose-400 font-bold">{option1.estimatedDowntimeHours} Hours (Line Stoppage)</td>
                <td className="py-2.5 text-emerald-400 font-bold">{option2.estimatedDowntimeHours} Hours (Zero Stoppage)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans font-medium text-slate-300">Client Delivery Delay</td>
                <td className="py-2.5 text-amber-400">{option1.unitsDelayed} Units Shift Stalled</td>
                <td className="py-2.5 text-emerald-400 font-bold">Zero Impact (Offloaded)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans font-medium text-slate-300">Catastrophic Protection</td>
                <td className="py-2.5 text-emerald-400 font-bold">{option1.catastrophicRiskReduction}% (Guaranteed)</td>
                <td className="py-2.5 text-cyan-400 font-bold">{option2.catastrophicRiskReduction}% (Derated Load)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-sans font-medium text-slate-300">Action Urgency</td>
                <td className="py-2.5 text-amber-400">{option1.urgency}</td>
                <td className="py-2.5 text-cyan-400">{option2.urgency}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
