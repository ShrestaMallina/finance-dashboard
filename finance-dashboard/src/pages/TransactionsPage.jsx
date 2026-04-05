import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import AddTransactionModal from "../components/AddTransactionModal";

const CATEGORIES = ["all", "Food", "Shopping", "Housing", "Health", "Entertainment", "Utilities", "Transport", "Education", "Income"];

export default function TransactionsPage() {
  const {
    role, search, setSearch, filterType, setFilterType,
    filterCategory, setFilterCategory, sortBy, setSortBy,
    filteredTransactions, darkMode,
  } = useApp();

  const [showModal, setShowModal] = useState(false);

  const fmt = (n) =>
    (n >= 0 ? "+" : "") + "₹" + Math.abs(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

  const exportCSV = () => {
    const headers = ["Date", "Description", "Category", "Type", "Amount"];
    const rows = filteredTransactions.map((t) =>
      [t.date, t.description, t.category, t.type, t.amount].join(",")
    );
    const blob = new Blob([[headers, ...rows].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "transactions.csv";
    a.click();
  };

  return (
    <div>
      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h5 className="fw-bold mb-0">Transactions</h5>
          <small className="text-muted">{filteredTransactions.length} records found</small>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={exportCSV}>
            <i className="bi bi-download me-1"></i>Export CSV
          </button>
          {role === "admin" && (
            <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>
              <i className="bi bi-plus-lg me-1"></i>Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className={`card border-0 shadow-sm mb-4 ${darkMode ? "bg-dark text-light" : "bg-white"}`}>
        <div className="card-body p-3">
          <div className="row g-2">
            <div className="col-md-4">
              <input
                className="form-control form-control-sm"
                placeholder="🔍 Search transactions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <select className="form-select form-select-sm" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select form-select-sm" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c === "all" ? "All Categories" : c}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <select className="form-select form-select-sm" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="date_desc">Latest First</option>
                <option value="date_asc">Oldest First</option>
                <option value="amount_desc">Amount ↓</option>
                <option value="amount_asc">Amount ↑</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className={`card border-0 shadow-sm ${darkMode ? "bg-dark text-light" : "bg-white"}`}>
        <div className="card-body p-0">
          {filteredTransactions.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox fs-1 d-block mb-2"></i>
              No transactions found.
            </div>
          ) : (
            <div className="table-responsive">
              <table className={`table mb-0 ${darkMode ? "table-dark" : ""} table-hover`}>
                <thead className={darkMode ? "table-dark" : "table-light"}>
                  <tr>
                    <th className="fw-semibold small">Date</th>
                    <th className="fw-semibold small">Description</th>
                    <th className="fw-semibold small">Category</th>
                    <th className="fw-semibold small">Type</th>
                    <th className="fw-semibold small text-end">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((t) => (
                    <tr key={t.id}>
                      <td className="small text-muted">{new Date(t.date).toLocaleDateString("en-IN")}</td>
                      <td className="small fw-medium">{t.description}</td>
                      <td>
                        <span className="badge rounded-pill bg-light text-dark border" style={{ fontSize: "0.7rem" }}>
                          {t.category}
                        </span>
                      </td>
                      <td>
                        <span className={`badge rounded-pill ${t.type === "income" ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"}`} style={{ fontSize: "0.7rem" }}>
                          {t.type}
                        </span>
                      </td>
                      <td className={`text-end fw-bold small ${t.amount >= 0 ? "text-success" : "text-danger"}`}>
                        {fmt(t.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
