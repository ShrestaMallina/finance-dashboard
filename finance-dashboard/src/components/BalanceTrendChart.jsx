import React from "react";
import { monthlyData } from "../data/transactions";

export default function BalanceTrendChart({ darkMode }) {
  const maxVal = Math.max(...monthlyData.map((d) => Math.max(d.income, d.expenses)));
  const chartH = 160;
  const chartW = 500;
  const padLeft = 50;
  const padBottom = 30;
  const innerW = chartW - padLeft - 20;
  const innerH = chartH - padBottom - 10;

  const getX = (i) => padLeft + (i / (monthlyData.length - 1)) * innerW;
  const getY = (val) => 10 + innerH - (val / maxVal) * innerH;

  const incomePoints = monthlyData.map((d, i) => `${getX(i)},${getY(d.income)}`).join(" ");
  const expensePoints = monthlyData.map((d, i) => `${getX(i)},${getY(d.expenses)}`).join(" ");

  const textColor = darkMode ? "#cbd5e1" : "#64748b";
  const gridColor = darkMode ? "#334155" : "#e2e8f0";

  return (
    <div className={`card border-0 shadow-sm mb-4 ${darkMode ? "bg-dark text-light" : "bg-white"}`}>
      <div className="card-body p-4">
        <h6 className="fw-bold mb-1">Monthly Balance Trend</h6>
        <p className="text-muted small mb-3">Income vs Expenses comparison</p>

        <div style={{ overflowX: "auto" }}>
          <svg viewBox={`0 0 ${chartW} ${chartH}`} style={{ width: "100%", minWidth: 300 }}>
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const y = 10 + innerH * (1 - t);
              return (
                <g key={t}>
                  <line x1={padLeft} y1={y} x2={padLeft + innerW} y2={y} stroke={gridColor} strokeDasharray="4" />
                  <text x={padLeft - 6} y={y + 4} textAnchor="end" fontSize="10" fill={textColor}>
                    {Math.round((maxVal * t) / 1000)}k
                  </text>
                </g>
              );
            })}

            {/* Income line */}
            <polyline fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinejoin="round" points={incomePoints} />
            {/* Expense line */}
            <polyline fill="none" stroke="#ef4444" strokeWidth="2.5" strokeLinejoin="round" points={expensePoints} />

            {/* Dots & Labels */}
            {monthlyData.map((d, i) => (
              <g key={i}>
                <circle cx={getX(i)} cy={getY(d.income)} r="4" fill="#10b981" />
                <circle cx={getX(i)} cy={getY(d.expenses)} r="4" fill="#ef4444" />
                <text x={getX(i)} y={chartH - 6} textAnchor="middle" fontSize="11" fill={textColor}>
                  {d.month}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="d-flex gap-4 mt-2">
          <span className="d-flex align-items-center gap-1 small">
            <span style={{ width: 14, height: 3, background: "#10b981", display: "inline-block", borderRadius: 2 }}></span>
            Income
          </span>
          <span className="d-flex align-items-center gap-1 small">
            <span style={{ width: 14, height: 3, background: "#ef4444", display: "inline-block", borderRadius: 2 }}></span>
            Expenses
          </span>
        </div>
      </div>
    </div>
  );
}
