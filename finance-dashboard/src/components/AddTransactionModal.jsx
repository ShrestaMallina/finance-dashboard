import React, { useState } from "react";
import { useApp } from "../context/AppContext";

const CATEGORIES = ["Food", "Shopping", "Housing", "Health", "Entertainment", "Utilities", "Transport", "Education", "Income", "Other"];

export default function AddTransactionModal({ onClose }) {
  const { addTransaction } = useApp();
  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = () => {
    if (!form.description.trim() || !form.amount || !form.date) {
      setError("Please fill all fields.");
      return;
    }
    const amt = parseFloat(form.amount);
    if (isNaN(amt) || amt <= 0) {
      setError("Enter a valid amount.");
      return;
    }
    addTransaction({
      ...form,
      amount: form.type === "expense" ? -amt : amt,
    });
    onClose();
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.4)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow">
          <div className="modal-header border-0">
            <h5 className="modal-title fw-bold">Add Transaction</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {error && <div className="alert alert-danger py-2">{error}</div>}

            <div className="mb-3">
              <label className="form-label small fw-semibold">Description</label>
              <input name="description" className="form-control" placeholder="e.g. Swiggy order" value={form.description} onChange={handleChange} />
            </div>

            <div className="row mb-3">
              <div className="col">
                <label className="form-label small fw-semibold">Amount (₹)</label>
                <input name="amount" type="number" className="form-control" placeholder="500" value={form.amount} onChange={handleChange} />
              </div>
              <div className="col">
                <label className="form-label small fw-semibold">Date</label>
                <input name="date" type="date" className="form-control" value={form.date} onChange={handleChange} />
              </div>
            </div>

            <div className="row mb-3">
              <div className="col">
                <label className="form-label small fw-semibold">Type</label>
                <select name="type" className="form-select" value={form.type} onChange={handleChange}>
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <div className="col">
                <label className="form-label small fw-semibold">Category</label>
                <select name="category" className="form-select" value={form.category} onChange={handleChange}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </div>
          <div className="modal-footer border-0">
            <button className="btn btn-light" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary px-4" onClick={handleSubmit}>Add</button>
          </div>
        </div>
      </div>
    </div>
  );
}
