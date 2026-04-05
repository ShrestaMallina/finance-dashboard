import React from "react";
import { useApp } from "../context/AppContext";

function SummaryCard({ title, amount, icon, bgClass, textClass, subtitle }) {
  const fmt = (n) =>
    "₹" + Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

  return (
    <div className="col-md-4 mb-4">
      <div className={`card border-0 shadow-sm h-100 ${bgClass}`}>
        <div className="card-body d-flex align-items-center gap-3 p-4">
          <div
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 56, height: 56, background: "rgba(255,255,255,0.25)", flexShrink: 0 }}
          >
            <i className={`bi ${icon} fs-4 ${textClass}`}></i>
          </div>
          <div>
            <p className="mb-1 small text-muted fw-semibold text-uppercase" style={{ letterSpacing: "0.05em" }}>
              {title}
            </p>
            <h3 className="mb-0 fw-bold" style={{ color: "#1e293b" }}>
              {fmt(amount)}
            </h3>
            {subtitle && <small className="text-muted">{subtitle}</small>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { totalBalance, totalIncome, totalExpenses } = useApp();

  return (
    <div className="row">
      <SummaryCard
        title="Total Balance"
        amount={totalBalance}
        icon="bi-wallet2"
        bgClass="bg-white"
        textClass="text-primary"
        subtitle="Current net balance"
      />
      <SummaryCard
        title="Total Income"
        amount={totalIncome}
        icon="bi-arrow-down-circle-fill"
        bgClass="bg-white"
        textClass="text-success"
        subtitle="All time earnings"
      />
      <SummaryCard
        title="Total Expenses"
        amount={totalExpenses}
        icon="bi-arrow-up-circle-fill"
        bgClass="bg-white"
        textClass="text-danger"
        subtitle="All time spending"
      />
    </div>
  );
}
