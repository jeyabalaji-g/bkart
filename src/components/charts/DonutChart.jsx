import { useState } from "react";

const DonutChart = ({
  data = [],
  size = 220,
  innerRadiusRatio = 0.65,
  centerTitle = "Total",
  centerValue = ""
}) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!data || data.length === 0) {
    return <div style={{ height: size, display: "flex", alignItems: "center", justifyContent: "center", color: "#94A3B8" }}>No data available</div>;
  }

  const total = data.reduce((sum, d) => sum + (Number(d.value) || 0), 0) || 1;
  const radius = size / 2;
  const outerRadius = radius - 10;
  const innerRadius = outerRadius * innerRadiusRatio;

  // Compute slices immutably with reduce
  const { slices } = data.reduce(
    (acc, d) => {
      const val = Number(d.value) || 0;
      const sliceAngle = (val / total) * 2 * Math.PI;
      const startAngle = acc.currentAngle;
      const endAngle = startAngle + sliceAngle;

      const x1 = radius + outerRadius * Math.cos(startAngle);
      const y1 = radius + outerRadius * Math.sin(startAngle);
      const x2 = radius + outerRadius * Math.cos(endAngle);
      const y2 = radius + outerRadius * Math.sin(endAngle);

      const x3 = radius + innerRadius * Math.cos(endAngle);
      const y3 = radius + innerRadius * Math.sin(endAngle);
      const x4 = radius + innerRadius * Math.cos(startAngle);
      const y4 = radius + innerRadius * Math.sin(startAngle);

      const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;

      const pathData = `
        M ${x1} ${y1}
        A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${x2} ${y2}
        L ${x3} ${y3}
        A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${x4} ${y4}
        Z
      `;

      acc.slices.push({
        ...d,
        pathData,
        startAngle,
        endAngle,
        percentage: d.percentage || ((val / total) * 100).toFixed(1)
      });

      acc.currentAngle = endAngle;
      return acc;
    },
    { slices: [], currentAngle: 0 }
  );

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "24px", flexWrap: "wrap" }}>
      {/* SVG Donut */}
      <div style={{ position: "relative", width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          style={{ transform: "rotate(-90deg)", overflow: "visible" }}
        >
          {slices.map((slice, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <path
                key={idx}
                d={slice.pathData}
                fill={slice.color || "#0061F2"}
                opacity={hoveredIndex === null || isHovered ? 1 : 0.6}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  transformOrigin: `${radius}px ${radius}px`,
                  transform: isHovered ? "scale(1.04)" : "scale(1)"
                }}
              />
            );
          })}
        </svg>

        {/* Center label */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            pointerEvents: "none"
          }}
        >
          <div style={{ fontSize: "11px", fontWeight: "600", color: "#64748B", textTransform: "uppercase" }}>
            {hoveredIndex !== null ? slices[hoveredIndex].label : centerTitle}
          </div>
          <div style={{ fontSize: "20px", fontWeight: "700", color: "#1E293B" }}>
            {hoveredIndex !== null
              ? `${slices[hoveredIndex].value} (${slices[hoveredIndex].percentage}%)`
              : centerValue || total}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", minWidth: "160px" }}>
        {slices.map((slice, idx) => (
          <div
            key={idx}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "10px",
              padding: "4px 8px",
              borderRadius: "4px",
              cursor: "pointer",
              background: hoveredIndex === idx ? "#F1F5F9" : "transparent",
              transition: "background 0.15s ease"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  backgroundColor: slice.color || "#0061F2"
                }}
              />
              <span style={{ fontSize: "13px", color: "#334155", fontWeight: hoveredIndex === idx ? "600" : "500" }}>
                {slice.label}
              </span>
            </div>
            <span style={{ fontSize: "13px", fontWeight: "600", color: "#64748B" }}>
              {slice.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonutChart;
