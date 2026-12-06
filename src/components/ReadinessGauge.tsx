import React from 'react';

interface ReadinessGaugeProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  targetCompany?: string;
}

export const ReadinessGauge: React.FC<ReadinessGaugeProps> = ({
  score,
  size = 200,
  strokeWidth = 14,
  targetCompany = 'All Target Companies',
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Clamped score
  const safeScore = Math.max(0, Math.min(100, score));
  // We'll create a 270 degree semi-gauge arc for an authentic dashboard meter feel
  const arcPercentage = 0.75;
  const totalDash = circumference * arcPercentage;
  const strokeDashoffset = totalDash - (safeScore / 100) * totalDash;

  // Determine status color and copy
  let strokeColor = '#10B981'; // Green
  let textColor = 'text-emerald-700';
  let statusText = 'Placement Ready';
  let tierSubtext = 'Eligible for Tier-1 Product & Tech Drives';

  if (safeScore < 60) {
    strokeColor = '#EF4444'; // Red
    textColor = 'text-rose-700';
    statusText = 'At-Risk / Needs Action';
    tierSubtext = 'Significant gaps below baseline cutoffs';
  } else if (safeScore < 80) {
    strokeColor = '#F59E0B'; // Amber
    textColor = 'text-amber-700';
    statusText = 'Progressing (On Track)';
    tierSubtext = 'Moderate gap to target company benchmarks';
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl border border-slate-200 shadow-xs relative">
      <div className="text-center mb-3">
        <h3 className="text-sm font-semibold tracking-wide text-slate-700 uppercase">
          Composite Readiness Meter
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Benchmark Target: <span className="font-medium text-slate-800">{targetCompany}</span>
        </p>
      </div>

      <div className="relative flex items-center justify-center" style={{ width: size, height: size * 0.85 }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-135"
          viewBox={`0 0 ${size} ${size}`}
        >
          {/* Background track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            strokeDasharray={`${totalDash} ${circumference}`}
            strokeLinecap="round"
          />
          {/* Active progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={`${totalDash} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-700 ease-out"
          />
        </svg>

        {/* Center score readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
          <div className="flex items-baseline">
            <span className="text-5xl font-extrabold tracking-tight font-mono tabular-nums text-slate-900">
              {safeScore}
            </span>
            <span className="text-xl font-bold text-slate-400 ml-0.5">/100</span>
          </div>
          <span className={`text-xs font-semibold mt-1 px-2.5 py-0.5 rounded-full ${
            safeScore >= 80 ? 'bg-emerald-50 text-emerald-700' :
            safeScore >= 60 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
          }`}>
            {statusText}
          </span>
        </div>
      </div>

      {/* Legend and explanation */}
      <div className="w-full mt-3 pt-3 border-t border-slate-100 flex flex-col items-center text-center">
        <p className="text-xs text-slate-600 font-medium">
          {tierSubtext}
        </p>
        <div className="flex items-center gap-4 mt-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>&lt;60 At-Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>60–79 On Track</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>80+ Placement Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};
