import React from 'react';

interface SensorGaugeProps {
  label: string;
  value: number;
  unit: string;
  min?: number;
  max: number;
  threshold?: number;
  size?: number;
  type?: 'temperature' | 'vibration' | 'health' | 'generic';
  showWarningThreshold?: boolean;
}

export const SensorGauge: React.FC<SensorGaugeProps> = ({
  label,
  value,
  unit,
  min = 0,
  max,
  threshold,
  size = 140,
  type = 'generic',
  showWarningThreshold = true
}) => {
  const radius = (size - 24) / 2;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  // Use a 240 degree arc for gauge look
  const arcLength = circumference * 0.75;
  const normalizedValue = Math.min(Math.max(value, min), max);
  const percentage = (normalizedValue - min) / (max - min);
  const strokeDashoffset = arcLength - percentage * arcLength;

  // Determine color based on threshold or health
  let colorClass = 'text-cyan-400';
  let glowClass = 'drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]';

  if (type === 'health') {
    if (value < 50) {
      colorClass = 'text-rose-500';
      glowClass = 'drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]';
    } else if (value < 75) {
      colorClass = 'text-amber-400';
      glowClass = 'drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]';
    } else {
      colorClass = 'text-emerald-400';
      glowClass = 'drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]';
    }
  } else if (threshold) {
    if (value > threshold * 1.1) {
      colorClass = 'text-rose-500';
      glowClass = 'drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]';
    } else if (value > threshold * 0.9) {
      colorClass = 'text-amber-400';
      glowClass = 'drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]';
    } else {
      colorClass = 'text-cyan-400';
      glowClass = 'drop-shadow-[0_0_8px_rgba(0,229,255,0.5)]';
    }
  }

  const rotationAngle = 135; // start from bottom left

  return (
    <div className="flex flex-col items-center justify-center relative select-none">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform"
          style={{ transform: `rotate(${rotationAngle}deg)` }}
        >
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
          />

          {/* Warning Threshold Indicator Tick */}
          {threshold && showWarningThreshold && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke="rgba(244, 63, 94, 0.4)"
              strokeWidth={strokeWidth + 2}
              strokeDasharray={`4 ${circumference}`}
              strokeDashoffset={arcLength - ((threshold - min) / (max - min)) * arcLength}
              strokeLinecap="round"
            />
          )}

          {/* Active Value Bar */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={`transition-all duration-700 ease-out ${colorClass} ${glowClass}`}
          />
        </svg>

        {/* Center Text Readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-xl font-bold font-mono tracking-tight text-white">
            {typeof value === 'number' ? value.toFixed(1) : value}
          </span>
          <span className="text-[11px] font-mono font-medium text-slate-400 -mt-0.5">
            {unit}
          </span>
        </div>
      </div>

      <div className="text-center mt-1">
        <p className="text-xs font-medium text-slate-300 tracking-wide">{label}</p>
        {threshold && (
          <p className="text-[10px] text-slate-500 font-mono">
            Safe limit: {threshold} {unit}
          </p>
        )}
      </div>
    </div>
  );
};
