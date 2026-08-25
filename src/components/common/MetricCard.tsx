import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean | 'neutral';
  };
  variant?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'purple';
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'cyan',
  onClick
}) => {
  const getColors = () => {
    switch (variant) {
      case 'emerald':
        return {
          iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
          border: 'hover:border-emerald-500/40',
          glow: 'hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]',
          badge: 'text-emerald-400'
        };
      case 'amber':
        return {
          iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
          border: 'hover:border-amber-500/40',
          glow: 'hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]',
          badge: 'text-amber-400'
        };
      case 'rose':
        return {
          iconBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
          border: 'hover:border-rose-500/40',
          glow: 'hover:shadow-[0_0_20px_rgba(244,63,94,0.15)]',
          badge: 'text-rose-400'
        };
      case 'purple':
        return {
          iconBg: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
          border: 'hover:border-purple-500/40',
          glow: 'hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]',
          badge: 'text-purple-400'
        };
      case 'cyan':
      default:
        return {
          iconBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
          border: 'hover:border-cyan-500/40',
          glow: 'hover:shadow-[0_0_20px_rgba(0,229,255,0.15)]',
          badge: 'text-cyan-400'
        };
    }
  };

  const colors = getColors();

  return (
    <div
      onClick={onClick}
      className={`glass-card p-5 rounded-2xl border border-slate-800/80 transition-all duration-300 ${colors.border} ${colors.glow} ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{title}</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-2xl font-bold font-mono text-white tracking-tight">{value}</h3>
          </div>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>

        <div className={`p-3 rounded-xl border ${colors.iconBg}`}>
          <Icon size={22} />
        </div>
      </div>

      {trend && (
        <div className="mt-3 pt-3 border-t border-slate-800/60 flex items-center gap-1.5 text-xs">
          {trend.positive === true && (
            <span className="flex items-center text-emerald-400 font-medium">
              <TrendingUp size={14} className="mr-1" />
              {trend.value}
            </span>
          )}
          {trend.positive === false && (
            <span className="flex items-center text-rose-400 font-medium">
              <TrendingDown size={14} className="mr-1" />
              {trend.value}
            </span>
          )}
          {trend.positive === 'neutral' && (
            <span className="flex items-center text-slate-400 font-medium">
              <Minus size={14} className="mr-1" />
              {trend.value}
            </span>
          )}
          <span className="text-slate-500">vs. last shift</span>
        </div>
      )}
    </div>
  );
};
