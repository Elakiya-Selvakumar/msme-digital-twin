import React from 'react';
import { useMachines } from '../context/MachineContext';
import { useLanguage } from '../context/LanguageContext';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import {
  FileBarChart,
  Download,
  Printer
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { decisions, totalLossPreventedINR } = useMachines();
  const { t } = useLanguage();

  // Loss savings monthly trend data
  const monthlySavingsData = [
    { month: 'Mar', saved: 120000, prevented: 280000 },
    { month: 'Apr', saved: 180000, prevented: 340000 },
    { month: 'May', saved: 210000, prevented: 410000 },
    { month: 'Jun', saved: 190000, prevented: 390000 },
    { month: 'Jul', saved: 320000, prevented: 580000 },
    { month: 'Aug', saved: 410000, prevented: 865000 },
  ];

  // Failure Mode Root Cause Pie Data
  const failureModeData = [
    { name: 'Spindle Bearing Wear', value: 42, color: '#00E5FF' },
    { name: 'Thermal Runaway', value: 28, color: '#F43F5E' },
    { name: 'Hydraulic Seal Leak', value: 18, color: '#A855F7' },
    { name: 'Filter / Coolant Choke', value: 12, color: '#10B981' },
  ];

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Incident ID,Machine Code,Selected Option,Cost INR,Downtime Saved Hours,Loss Prevented INR\n" +
      decisions.map(d => `${d.id},${d.machineCode},"${d.selectedOption}",${d.estimatedCostINR},${d.downtimeHours},${d.financialLossPreventedINR}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "MSME_Digital_Twin_Report_2026.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <FileBarChart className="text-cyan-400" size={22} />
            MSME Loss Prevention & Reliability Analytics
          </h2>
          <p className="text-xs text-slate-400">
            Executive performance metrics, downtime reduction, and return-on-investment auditing
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-mono font-medium flex items-center gap-1.5 transition-colors"
          >
            <Download size={14} className="text-cyan-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors"
          >
            <Printer size={14} />
            <span>Print Executive PDF</span>
          </button>
        </div>
      </div>

      {/* Top Loss Savings Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-purple-500/30 space-y-1">
          <span className="text-xs font-mono text-purple-400 uppercase">Total Financial Loss Prevented</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
            ₹{totalLossPreventedINR.toLocaleString('en-IN')}
          </h3>
          <p className="text-[11px] text-slate-400 font-mono">
            ~$29,400 USD Saved Across 6 Months
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-emerald-500/30 space-y-1">
          <span className="text-xs font-mono text-emerald-400 uppercase">Unplanned Downtime Avoided</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
            42.8 Hours
          </h3>
          <p className="text-[11px] text-slate-400 font-mono">
            88% reduction vs traditional reactive maintenance
          </p>
        </div>

        <div className="glass-card p-5 rounded-2xl border border-cyan-500/30 space-y-1">
          <span className="text-xs font-mono text-cyan-400 uppercase">Mean Time To Repair (MTTR)</span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">
            1.4 Hours
          </h3>
          <p className="text-[11px] text-slate-400 font-mono">
            Pre-staged parts & Dual AI guidance
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Loss Prevention Trend */}
        <div className="lg:col-span-7 glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
              Monthly Loss Savings & Prevented Costs (₹)
            </h3>
            <span className="text-[10px] font-mono text-emerald-400">+28% YoY Growth</span>
          </div>

          <div className="h-64 bg-slate-950/60 rounded-xl border border-slate-800/80 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySavingsData}>
                <XAxis dataKey="month" stroke="#64748B" tick={{ fill: '#64748B', fontSize: 11 }} />
                <YAxis stroke="#64748B" tick={{ fill: '#64748B', fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
                <Bar dataKey="prevented" name="Losses Prevented (₹)" fill="#00E5FF" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saved" name="Direct Maintenance (₹)" fill="#A855F7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Failure Mode Distribution */}
        <div className="lg:col-span-5 glass-card rounded-2xl border border-slate-800 p-6 space-y-4">
          <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
            Predictive Root Cause Distribution
          </h3>

          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={failureModeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {failureModeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '8px', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
            {failureModeData.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-300 truncate">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
