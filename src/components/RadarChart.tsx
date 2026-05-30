'use client';

import { DimensionKey, dimensionLabels } from '@/lib/assessment';

interface RadarChartProps {
  dimensions: Record<DimensionKey, number>;
  maxScore: number;
}

const LABEL_COUNT = 6;

export default function RadarChart({ dimensions, maxScore }: RadarChartProps) {
  const dims = Object.keys(dimensionLabels) as DimensionKey[];
  const perDimMax = maxScore / dims.length;

  // Calculate coordinates for each dimension
  const centerX = 120;
  const centerY = 120;
  const radius = 100;

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / LABEL_COUNT - Math.PI / 2;
    const normalizedValue = Math.min(value / perDimMax, 1);
    const r = radius * normalizedValue;
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
    };
  };

  const getGridPoint = (index: number, level: number) => {
    const angle = (Math.PI * 2 * index) / LABEL_COUNT - Math.PI / 2;
    const r = radius * level;
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
    };
  };

  const labelPoint = (index: number) => {
    const angle = (Math.PI * 2 * index) / LABEL_COUNT - Math.PI / 2;
    const r = radius + 24;
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
    };
  };

  // Build data polygon
  const dataPoints = dims.map((dim, i) => getPoint(i, dimensions[dim]));
  const dataPath = dataPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + 'Z';

  // Score values
  const scoreValues = dims.map((dim) => Math.round((dimensions[dim] / perDimMax) * 100));

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 240 240"
        className="w-full max-w-[280px] h-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Grid rings */}
        {[0.2, 0.4, 0.6, 0.8, 1].map((level, ringIdx) => {
          const ringPoints = dims.map((_, i) => getGridPoint(i, level));
          const ringPath =
            ringPoints.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ') + 'Z';
          return (
            <path
              key={ringIdx}
              d={ringPath}
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis lines */}
        {dims.map((_, i) => {
          const p = getGridPoint(i, 1);
          return (
            <line
              key={i}
              x1={centerX}
              y1={centerY}
              x2={p.x}
              y2={p.y}
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />
          );
        })}

        {/* Data area */}
        <path
          d={dataPath}
          fill="rgba(255, 215, 0, 0.15)"
          stroke="#FFD700"
          strokeWidth="2"
        />

        {/* Data points */}
        {dataPoints.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="3"
            fill="#FFD700"
            stroke="#1a1a2e"
            strokeWidth="1.5"
          />
        ))}

        {/* Labels */}
        {dims.map((dim, i) => {
          const lp = labelPoint(i);
          return (
            <text
              key={i}
              x={lp.x}
              y={lp.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-[9px]"
              fill="rgba(255, 255, 255, 0.6)"
            >
              {dimensionLabels[dim]}
            </text>
          );
        })}
      </svg>

      {/* Score list */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 w-full max-w-md">
        {dims.map((dim, i) => (
          <div
            key={i}
            className="flex items-center gap-2 bg-space-gray/30 rounded-lg px-3 py-2"
          >
            <div className="flex-1 min-w-0">
              <p className="text-[10px] text-galaxy-offwhite/50 truncate">
                {dimensionLabels[dim]}
              </p>
              <div className="w-full h-1.5 bg-star-blue rounded-full mt-1 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${scoreValues[i]}%`,
                    background: `linear-gradient(90deg, #FFD700, ${scoreValues[i] > 60 ? '#00D2FF' : '#7B2D8B'})`,
                  }}
                />
              </div>
            </div>
            <span
              className="text-sm font-bold"
              style={{
                color: scoreValues[i] > 60 ? '#00D2FF' : scoreValues[i] > 40 ? '#FFD700' : '#FF6B6B',
              }}
            >
              {scoreValues[i]}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
