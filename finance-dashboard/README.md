# FinTrack — Finance Dashboard UI

A clean, interactive finance dashboard built with **React 18 + Bootstrap 5** for the Zorvyn Frontend Developer Intern screening assessment.

---

## 🚀 Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

App runs at `http://localhost:5173`

---

## 📁 Project Structure

```
src/
├── context/
│   └── AppContext.jsx       # Global state (React Context)
├── data/
│   └── transactions.js      # Mock transactions + chart data
├── components/
│   ├── Navbar.jsx           # Navigation + role switcher + dark mode
│   ├── SummaryCards.jsx     # Balance, Income, Expense cards
│   ├── BalanceTrendChart.jsx # SVG line chart (time-based)
│   ├── SpendingBreakdown.jsx # SVG donut chart (categorical)
│   └── AddTransactionModal.jsx # Admin-only add form
├── pages/
│   ├── DashboardPage.jsx    # Overview with charts + recent txns
│   ├── TransactionsPage.jsx # Table with filter/sort/search/export
│   └── InsightsPage.jsx     # Insights + category bar chart
├── App.jsx                  # Root with page routing
└── main.jsx                 # Entry point
```

---

## ✅ Features Implemented

### Core Requirements
- **Dashboard Overview** — Summary cards (Balance, Income, Expenses), balance trend line chart, spending breakdown donut chart
- **Transactions Section** — Table with date, amount, category, type; search, filter by type/category, sort by date/amount; CSV export
- **Role-Based UI** — Viewer (read-only) / Admin (can add transactions) — switch via navbar dropdown
- **Insights Section** — Highest spending category, monthly comparison, savings rate, category bar chart
- **State Management** — React Context + useMemo for derived state

### Optional Enhancements
- **Dark Mode** — Full dark theme toggle in navbar
- **Export CSV** — Download filtered transactions as CSV
- **Responsive** — Works across mobile, tablet, desktop

---

## 🛠 Tech Stack

- React 18 (functional components, hooks)
- Bootstrap 5 + Bootstrap Icons
- Vite (build tool)
- React Context API (state management)
- Vanilla SVG (charts — no external chart library)

---

## 💡 Design Decisions

- **No external chart library** — Charts are built with plain SVG to keep bundle small and show understanding of geometry
- **Context over Redux** — App is small enough that Context + useMemo handles all state cleanly
- **Static mock data** — All data lives in `/data/transactions.js` — easy to swap with a real API
- **Role simulation** — Admin/Viewer roles are toggled in the UI; no backend needed for evaluation
