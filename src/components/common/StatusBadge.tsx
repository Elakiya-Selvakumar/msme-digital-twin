import React from 'react';
import { RiskLevel } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { CheckCircle2, AlertTriangle, AlertOctagon, Flame } from 'lucide-react';

interface StatusBadgeProps {
  status: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
  showPulse?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showPulse = true,
  className = ''
}) => {
  const { t } = useLanguage();

  const getStatusConfig = () => {
    switch (status) {
      case 'Normal':
        return {
          label: t.status.normal,
          bg: 'bg-emerald-500/15',
          border: 'border-emerald-500/30',
          text: 'text-emerald-400',
          glow: 'shadow-emerald-500/20',
          pulseBg: 'bg-emerald-400',
          icon: CheckCircle2
        };
      case 'Warning':
        return {
          label: t.status.warning,
          bg: 'bg-amber-500/15',
          border: 'border-amber-500/30',
          text: 'text-amber-400',
          glow: 'shadow-amber-500/20',
          pulseBg: 'bg-amber-400',
          icon: AlertTriangle
        };
      case 'High Risk':
        return {
          label: t.status.highRisk,
          bg: 'bg-orange-500/15',
          border: 'border-orange-500/30',
          text: 'text-orange-400',
          glow: 'shadow-orange-500/30',
          pulseBg: 'bg-orange-400',
          icon: Flame
        };
      case 'Critical':
        return {
          label: t.status.critical,
          bg: 'bg-rose-500/20',
          border: 'border-rose-500/40',
          text: 'text-rose-400',
          glow: 'shadow-rose-500/40',
          pulseBg: 'bg-rose-500',
          icon: AlertOctagon
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs font-medium gap-1.5',
    lg: 'px-3.5 py-1.5 text-sm font-semibold gap-2'
  }[size];

  const iconSizes = {
    sm: 12,
    md: 14,
    lg: 16
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-full border backdrop-blur-md shadow-sm transition-all duration-300 ${config.bg} ${config.border} ${config.text} ${config.glow} ${sizeClasses} ${className}`}
    >
      {showPulse && (
        <span className="relative flex h-2 w-2">
          {(status === 'High Risk' || status === 'Critical') && (
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${config.pulseBg}`}
            />
          )}
          <span className={`relative inline-flex rounded-full h-2 w-2 ${config.pulseBg}`} />
        </span>
      )}
      <Icon size={iconSizes} className="shrink-0" />
      <span className="tracking-wide uppercase font-mono">{config.label}</span>
    </span>
  );
};
