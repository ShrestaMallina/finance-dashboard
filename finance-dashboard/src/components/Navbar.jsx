import React from "react";
import { useApp } from "../context/AppContext";

export default function Navbar({ activePage, setActivePage }) {
  const { role, setRole, darkMode, setDarkMode } = useApp();

  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? "navbar-dark bg-dark" : "navbar-light bg-white"} shadow-sm px-3 sticky-top`}>
      <div className="container-fluid">
        <span className="navbar-brand fw-bold d-flex align-items-center gap-2" style={{ color: "#2563eb", fontSize: "1.3rem" }}>
          <i className="bi bi-bar-chart-fill"></i> FinTrack
        </span>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {["Dashboard", "Transactions", "Insights"].map((page) => (
              <li className="nav-item" key={page}>
                <button
                  className={`nav-link btn btn-link text-decoration-none ${activePage === page ? "fw-bold text-primary" : ""}`}
                  onClick={() => setActivePage(page)}
                >
                  {page}
                </button>
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-3 flex-wrap">
            <div className="d-flex align-items-center gap-2">
              <i className={`bi bi-person-circle ${darkMode ? "text-light" : "text-muted"}`}></i>
              <select
                className="form-select form-select-sm"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{ minWidth: "120px" }}
              >
                <option value="viewer">👁 Viewer</option>
                <option value="admin">🔑 Admin</option>
              </select>
            </div>

            <button
              className={`btn btn-sm ${darkMode ? "btn-light" : "btn-outline-secondary"}`}
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle Dark Mode"
            >
              <i className={`bi ${darkMode ? "bi-sun-fill" : "bi-moon-fill"}`}></i>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
