import React, { useState } from 'react';
import { TrendPoint } from '../types';

interface TrendChartProps {
  trendHistory: TrendPoint[];
}

export const TrendChart: React.FC<TrendChartProps> = ({ trendHistory }) => {
  const [activeMetric, setActiveMetric] = useState<'readinessScore' | 'resumeScore' | 'testIndex' | 'interviewScore'>('readinessScore');

  const metricConfigs = {
    readinessScore: {
      label: 'Overall Readiness',
      color: '#2563EB', // Blue
      max: 100,
      formatter: (v: number) => `${v}%`,
      unit: '%',
    },
    resumeScore: {
      label: 'ATS Resume Score',
      color: '#059669', // Emerald
      max: 10,
      formatter: (v: number) => `${v.toFixed(1)}/10`,
      unit: '/10',
    },
    testIndex: {
      label: 'Test Readiness Index',
      color: '#D97706', // Amber
      max: 100,
      formatter: (v: number) => `${v}%`,
      unit: '%',
    },
    interviewScore: {
      label: 'Mock Interview Score',
      color: '#7C3AED', // Violet
      max: 10,
      formatter: (v: number) => `${v.toFixed(1)}/10`,
      unit: '/10',
    },
  };

  const currentConfig = metricConfigs[activeMetric];

  // SVG dimensions
  const width = 640;
  const height = 200;
  const padding = { top: 20, right: 30, bottom: 35, left: 45 };

  const innerWidth = width - padding.left - padding.right;
  const innerHeight = height - padding.top - padding.bottom;

  // Normalize points
  const points = trendHistory.map((pt, idx) => {
    const rawVal = pt[activeMetric];
    const x = padding.left + (idx / (trendHistory.length - 1)) * innerWidth;
    const yRatio = rawVal / currentConfig.max;
    const y = padding.top + innerHeight - (yRatio * innerHeight);
    return { x, y, rawVal, period: pt.period };
  });

  // SVG path line
  const linePath = points.reduce((acc, p, idx) => {
    return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
  }, '');

  // Fill area gradient
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padding.top + innerHeight} L ${points[0].x} ${padding.top + innerHeight} Z`;

  // Calculate improvement delta
  const initialVal = trendHistory[0][activeMetric];
  const latestVal = trendHistory[trendHistory.length - 1][activeMetric];
  const delta = Math.round((latestVal - initialVal) * 10) / 10;
  const deltaPercent = Math.round(((latestVal - initialVal) / initialVal) * 100);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <span>Historical Trajectory</span>
            <span aria-hidden="true">·</span>
            <span>90-Day Progression</span>
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Readiness Velocity & Trend
          </h3>
        </div>

        {/* Metric Selector Buttons */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto">
          {(Object.keys(metricConfigs) as (keyof typeof metricConfigs)[]).map((key) => {
            const config = metricConfigs[key];
            const isSelected = activeMetric === key;
            return (
              <button
                key={key}
                onClick={() => setActiveMetric(key)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {config.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Trajectory Headline */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl font-bold font-mono tabular-nums text-slate-900">
          {currentConfig.formatter(latestVal)}
        </span>
        <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-sm">
          +{delta > 0 ? delta : 0} {currentConfig.unit} (+{deltaPercent}%) in 90 days
        </span>
        <span className="text-xs text-slate-500 hidden sm:inline">
          Proactive preparation demonstrated steady upward momentum
        </span>
      </div>

      {/* SVG Chart */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto max-h-[220px] overflow-visible"
        >
          <defs>
            <linearGradient id={`grad-${activeMetric}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={currentConfig.color} stopOpacity="0.18" />
              <stop offset="100%" stopColor={currentConfig.color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y = padding.top + innerHeight * (1 - ratio);
            const val = Math.round(ratio * currentConfig.max * 10) / 10;
            return (
              <g key={ratio}>
                <line
                  x1={padding.left}
                  y1={y}
                  x2={width - padding.right}
                  y2={y}
                  stroke="#F1F5F9"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="text-[10px] fill-slate-400 font-mono"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Area under curve */}
          <path d={areaPath} fill={`url(#grad-${activeMetric})`} />

          {/* Main stroke line */}
          <path
            d={linePath}
            fill="none"
            stroke={currentConfig.color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points */}
          {points.map((p, idx) => (
            <g key={idx} className="group">
              <circle
                cx={p.x}
                cy={p.y}
                r="4.5"
                fill="white"
                stroke={currentConfig.color}
                strokeWidth="2.5"
                className="transition-transform group-hover:scale-125"
              />
              {/* Tooltip value */}
              <text
                x={p.x}
                y={p.y - 10}
                textAnchor="middle"
                className="text-[11px] font-bold font-mono fill-slate-800"
              >
                {currentConfig.formatter(p.rawVal)}
              </text>
              {/* X Axis period label */}
              <text
                x={p.x}
                y={height - 10}
                textAnchor="middle"
                className="text-[11px] fill-slate-500 font-medium"
              >
                {p.period}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
