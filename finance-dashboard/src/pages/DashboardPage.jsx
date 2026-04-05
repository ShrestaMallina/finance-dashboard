import React from "react";
import SummaryCards from "../components/SummaryCards";
import BalanceTrendChart from "../components/BalanceTrendChart";
import SpendingBreakdown from "../components/SpendingBreakdown";
import { useApp } from "../context/AppContext";

export default function DashboardPage() {
  const { allTransactions, darkMode, role } = useApp();

  const recent = [...allTransactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const fmt = (n) =>
    (n >= 0 ? "+" : "") + "₹" + Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h5 className="fw-bold mb-0">Welcome back 👋</h5>
          <small className="text-muted">Here's your financial overview</small>
        </div>
        <span className={`badge px-3 py-2 ${role === "admin" ? "bg-warning text-dark" : "bg-secondary"}`}>
          <i className={`bi ${role === "admin" ? "bi-shield-fill-check" : "bi-eye-fill"} me-1`}></i>
          {role === "admin" ? "Admin" : "Viewer"} Mode
        </span>
      </div>

      <SummaryCards />

      <div className="row">
        <div className="col-lg-7">
          <BalanceTrendChart darkMode={darkMode} />
        </div>
        <div className="col-lg-5">
          <SpendingBreakdown darkMode={darkMode} />
        </div>
      </div>

      {/* Recent transactions */}
      <div className={`card border-0 shadow-sm ${darkMode ? "bg-dark text-light" : "bg-white"}`}>
        <div className="card-body p-4">
          <h6 className="fw-bold mb-3">Recent Transactions</h6>
          {recent.map((t) => (
            <div key={t.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: 38, height: 38, background: t.type === "income" ? "#dcfce7" : "#fee2e2", flexShrink: 0 }}
                >
                  <i className={`bi ${t.type === "income" ? "bi-arrow-down-circle-fill text-success" : "bi-arrow-up-circle-fill text-danger"} small`}></i>
                </div>
                <div>
                  <p className="mb-0 small fw-medium">{t.description}</p>
                  <small className="text-muted">{new Date(t.date).toLocaleDateString("en-IN")} · {t.category}</small>
                </div>
              </div>
              <span className={`fw-bold small ${t.amount >= 0 ? "text-success" : "text-danger"}`}>
                {fmt(t.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
