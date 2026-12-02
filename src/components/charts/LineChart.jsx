import { useState } from "react";

const LineChart = ({
  data = [],
  height = 260,
  lineColor = "#0061F2",
  unit = ""
}) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  if (!data || data.length === 0) {
    return <div style={{ height, display: "flex", alignItems: "center", justifyContent: "center", color: "#94A3B8" }}>No data available</div>;
  }

  const chartWidth = 560;
  const paddingX = 40;
  const paddingTop = 20;
  const paddingBottom = 40;
  const plotWidth = chartWidth - paddingX * 2;
  const plotHeight = height - paddingTop - paddingBottom;

  const maxValue = Math.max(...data.map((d) => Number(d.value) || 0), 10);
  const gridLevels = [0, 0.25, 0.5, 0.75, 1];

  const points = data.map((d, i) => {
    const x = paddingX + (i / (data.length - 1 || 1)) * plotWidth;
    const y = paddingTop + plotHeight - ((Number(d.value) || 0) / maxValue) * plotHeight;
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, "");

  const areaD = points.length > 0
    ? `${pathD} L ${points[points.length - 1].x} ${paddingTop + plotHeight} L ${points[0].x} ${paddingTop + plotHeight} Z`
    : "";

  return (
    <div style={{ width: "100%", position: "relative" }}>
      <svg
        viewBox={`0 0 ${chartWidth} ${height}`}
        style={{ width: "100%", height: "auto", overflow: "visible" }}
      >
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={lineColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={lineColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Gridlines */}
        {gridLevels.map((lvl, i) => {
          const y = paddingTop + plotHeight - lvl * plotHeight;
          const val = Math.round(lvl * maxValue);
          return (
            <g key={i}>
              <line
                x1={paddingX}
                y1={y}
                x2={chartWidth - 10}
                y2={y}
                stroke="#E2E8F0"
                strokeDasharray={lvl === 0 ? "0" : "3 3"}
              />
              <text
                x={paddingX - 8}
                y={y + 4}
                textAnchor="end"
                fontSize="11"
                fill="#94A3B8"
              >
                {unit ? `${unit}${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}` : val}
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaD} fill="url(#lineGrad)" />

        {/* Line */}
        <path
          d={pathD}
          fill="none"
          stroke={lineColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points & X Labels */}
        {points.map((pt, idx) => {
          const isHovered = hoveredPoint === idx;
          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredPoint(idx)}
              onMouseLeave={() => setHoveredPoint(null)}
              style={{ cursor: "pointer" }}
            >
              {/* Point circle */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : 4}
                fill="#FFFFFF"
                stroke={lineColor}
                strokeWidth={isHovered ? 3 : 2}
                style={{ transition: "all 0.15s ease" }}
              />

              {/* Tooltip on hover */}
              {isHovered && (
                <g>
                  <rect
                    x={pt.x - 30}
                    y={pt.y - 30}
                    width="60"
                    height="22"
                    rx="4"
                    fill="#1E293B"
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 15}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    {unit ? `${unit}${pt.value}` : pt.value}
                  </text>
                </g>
              )}

              {/* X-axis label */}
              <text
                x={pt.x}
                y={paddingTop + plotHeight + 20}
                textAnchor="middle"
                fontSize="11"
                fill={isHovered ? "#0061F2" : "#64748B"}
                fontWeight={isHovered ? "600" : "500"}
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default LineChart;
