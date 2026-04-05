import React from "react";
import { useApp } from "../context/AppContext";
import { categoryData, monthlyData } from "../data/transactions";

function InsightCard({ icon, label, value, sub, color, darkMode }) {
  return (
    <div className="col-md-4 mb-3">
      <div className={`card border-0 shadow-sm h-100 ${darkMode ? "bg-dark text-light" : "bg-white"}`}>
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span style={{ fontSize: "1.4rem" }}>{icon}</span>
            <span className="small text-muted fw-semibold">{label}</span>
          </div>
          <h4 className="fw-bold mb-0" style={{ color }}>{value}</h4>
          {sub && <small className="text-muted">{sub}</small>}
        </div>
      </div>
    </div>
  );
}

export default function InsightsPage() {
  const { allTransactions, totalIncome, totalExpenses, darkMode } = useApp();

  const sorted = [...categoryData].sort((a, b) => b.amount - a.amount);
  const highestCategory = sorted[0];
  const lowestCategory = sorted[sorted.length - 1];

  const savingsRate = (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1);

  const lastMonth = monthlyData[monthlyData.length - 2];
  const thisMonth = monthlyData[monthlyData.length - 1];
  const expenseDiff = thisMonth.expenses - lastMonth.expenses;
  const expenseTrend = expenseDiff >= 0 ? `↑ ₹${expenseDiff.toLocaleString("en-IN")} more` : `↓ ₹${Math.abs(expenseDiff).toLocaleString("en-IN")} less`;

  return (
    <div>
      <h5 className="fw-bold mb-1">Insights</h5>
      <p className="text-muted small mb-4">Key observations from your financial data</p>

      <div className="row">
        <InsightCard
          icon="🏆"
          label="Highest Spending Category"
          value={highestCategory.category}
          sub={`₹${highestCategory.amount.toLocaleString("en-IN")} total`}
          color="#ef4444"
          darkMode={darkMode}
        />
        <InsightCard
          icon="💚"
          label="Lowest Spending Category"
          value={lowestCategory.category}
          sub={`₹${lowestCategory.amount.toLocaleString("en-IN")} total`}
          color="#10b981"
          darkMode={darkMode}
        />
        <InsightCard
          icon="📊"
          label="Savings Rate"
          value={`${savingsRate}%`}
          sub="Of total income saved"
          color="#2563eb"
          darkMode={darkMode}
        />
        <InsightCard
          icon="📅"
          label="Monthly Comparison"
          value={expenseTrend}
          sub={`This month vs ${lastMonth.month}`}
          color={expenseDiff >= 0 ? "#ef4444" : "#10b981"}
          darkMode={darkMode}
        />
        <InsightCard
          icon="💰"
          label="Avg Monthly Income"
          value={`₹${(totalIncome / monthlyData.length).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`}
          sub="Based on available data"
          color="#8b5cf6"
          darkMode={darkMode}
        />
        <InsightCard
          icon="🎯"
          label="Total Transactions"
          value={allTransactions.length}
          sub={`${allTransactions.filter((t) => t.type === "income").length} income, ${allTransactions.filter((t) => t.type === "expense").length} expenses`}
          color="#f59e0b"
          darkMode={darkMode}
        />
      </div>

      {/* Category bar chart */}
      <div className={`card border-0 shadow-sm mt-2 ${darkMode ? "bg-dark text-light" : "bg-white"}`}>
        <div className="card-body p-4">
          <h6 className="fw-bold mb-3">Category-wise Spending</h6>
          {sorted.map((d) => {
            const pct = ((d.amount / sorted[0].amount) * 100).toFixed(0);
            return (
              <div key={d.category} className="mb-3">
                <div className="d-flex justify-content-between small mb-1">
                  <span className="fw-medium">{d.category}</span>
                  <span className="text-muted">₹{d.amount.toLocaleString("en-IN")}</span>
                </div>
                <div className="progress" style={{ height: 8, borderRadius: 8 }}>
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{ width: `${pct}%`, background: d.color, borderRadius: 8 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
