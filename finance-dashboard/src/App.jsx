import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import InsightsPage from "./pages/InsightsPage";

function AppContent() {
  const [activePage, setActivePage] = useState("Dashboard");
  const { darkMode } = useApp();

  const renderPage = () => {
    switch (activePage) {
      case "Transactions": return <TransactionsPage />;
      case "Insights": return <InsightsPage />;
      default: return <DashboardPage />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: darkMode ? "#0f172a" : "#f8fafc", color: darkMode ? "#f1f5f9" : "#1e293b", transition: "all 0.3s" }}>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <div className="container-fluid py-4" style={{ maxWidth: 1200 }}>
        {renderPage()}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
