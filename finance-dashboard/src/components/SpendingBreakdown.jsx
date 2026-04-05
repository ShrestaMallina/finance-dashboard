import React, { useState } from "react";
import { categoryData } from "../data/transactions";

function DonutChart({ data }) {
  const [hovered, setHovered] = useState(null);
  const total = data.reduce((s, d) => s + d.amount, 0);
  const cx = 80, cy = 80, r = 60, innerR = 35;
  let cumAngle = -Math.PI / 2;

  const slices = data.map((d) => {
    const angle = (d.amount / total) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(cumAngle);
    const y1 = cy + r * Math.sin(cumAngle);
    const x2 = cx + r * Math.cos(cumAngle + angle);
    const y2 = cy + r * Math.sin(cumAngle + angle);
    const xi1 = cx + innerR * Math.cos(cumAngle);
    const yi1 = cy + innerR * Math.sin(cumAngle);
    const xi2 = cx + innerR * Math.cos(cumAngle + angle);
    const yi2 = cy + innerR * Math.sin(cumAngle + angle);
    const large = angle > Math.PI ? 1 : 0;
    const path = `M ${xi1} ${yi1} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${innerR} ${innerR} 0 ${large} 0 ${xi1} ${yi1} Z`;
    cumAngle += angle;
    return { ...d, path, pct: ((d.amount / total) * 100).toFixed(1) };
  });

  return (
    <svg viewBox="0 0 160 160" style={{ width: 160, height: 160, flexShrink: 0 }}>
      {slices.map((s) => (
        <path
          key={s.category}
          d={s.path}
          fill={s.color}
          opacity={hovered && hovered !== s.category ? 0.5 : 1}
          style={{ cursor: "pointer", transition: "opacity 0.2s" }}
          onMouseEnter={() => setHovered(s.category)}
          onMouseLeave={() => setHovered(null)}
        />
      ))}
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10" fill="#64748b">Total</text>
      <text x={cx} y={cy + 8} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1e293b">
        ₹{(total / 1000).toFixed(0)}k
      </text>
    </svg>
  );
}

export default function SpendingBreakdown({ darkMode }) {
  const total = categoryData.reduce((s, d) => s + d.amount, 0);

  return (
    <div className={`card border-0 shadow-sm mb-4 ${darkMode ? "bg-dark text-light" : "bg-white"}`}>
      <div className="card-body p-4">
        <h6 className="fw-bold mb-1">Spending Breakdown</h6>
        <p className="text-muted small mb-3">By category</p>

        <div className="d-flex gap-3 align-items-center flex-wrap">
          <DonutChart data={categoryData} />
          <div className="flex-grow-1" style={{ minWidth: 150 }}>
            {categoryData.map((d) => (
              <div key={d.category} className="d-flex align-items-center justify-content-between mb-2">
                <div className="d-flex align-items-center gap-2">
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: d.color, display: "inline-block" }}></span>
                  <span className="small">{d.category}</span>
                </div>
                <span className="small fw-semibold text-muted">
                  {((d.amount / total) * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
