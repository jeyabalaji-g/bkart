import { useState } from "react";

const BarChart = ({
  data = [],
  height = 260,
  barColor = "#0061F2",
  unit = "",
  showValues = true
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!data || data.length === 0) {
    return <div style={{ height, display: "flex", alignItems: "center", justifyContent: "center", color: "#94A3B8" }}>No data available</div>;
  }

  const maxValue = Math.max(...data.map((d) => Number(d.value) || 0), 10);
  const chartHeight = height - 50;
  const chartWidth = 560;
  const paddingX = 40;
  const paddingBottom = 30;
  const availableWidth = chartWidth - paddingX * 2;
  const barWidth = Math.min(36, availableWidth / data.length - 12);
  const slotWidth = availableWidth / data.length;

  // Grid levels (4 levels)
  const gridLevels = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div style={{ width: "100%", position: "relative" }}>
      <svg
        viewBox={`0 0 ${chartWidth} ${height}`}
        style={{ width: "100%", height: "auto", overflow: "visible" }}
      >
        {/* Horizontal gridlines and Y-axis labels */}
        {gridLevels.map((lvl, i) => {
          const y = chartHeight - lvl * (chartHeight - 20) + 10;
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

        {/* Bars */}
        {data.map((item, idx) => {
          const val = Number(item.value) || 0;
          const barHeight = ((val / maxValue) * (chartHeight - 20)) || 2;
          const x = paddingX + idx * slotWidth + (slotWidth - barWidth) / 2;
          const y = chartHeight + 10 - barHeight;
          const isHovered = hoveredIndex === idx;
          const fill = item.color || barColor;

          return (
            <g
              key={idx}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ cursor: "pointer" }}
            >
              {/* Invisible touch/hover target */}
              <rect
                x={paddingX + idx * slotWidth}
                y={10}
                width={slotWidth}
                height={chartHeight + 20}
                fill="transparent"
              />
              {/* Visible Bar with rounded top */}
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx="4"
                fill={fill}
                opacity={isHovered ? 1 : 0.85}
                style={{
                  transition: "all 0.2s ease",
                  filter: isHovered ? "drop-shadow(0 4px 6px rgba(0,97,242,0.3))" : "none"
                }}
              />
              {/* Bar Top Value Label */}
              {showValues && isHovered && (
                <text
                  x={x + barWidth / 2}
                  y={y - 6}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="#202B3C"
                >
                  {unit ? `${unit}${val}` : val}
                </text>
              )}
              {/* X-axis Label */}
              <text
                x={x + barWidth / 2}
                y={chartHeight + paddingBottom}
                textAnchor="middle"
                fontSize="11"
                fill={isHovered ? "#0061F2" : "#64748B"}
                fontWeight={isHovered ? "600" : "500"}
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default BarChart;
