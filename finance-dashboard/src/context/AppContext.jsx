import React, { createContext, useContext, useState, useMemo } from "react";
import { transactions } from "../data/transactions";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date_desc");
  const [darkMode, setDarkMode] = useState(false);
  const [allTransactions, setAllTransactions] = useState(transactions);

  const filteredTransactions = useMemo(() => {
    let data = [...allTransactions];

    if (search.trim()) {
      data = data.filter(
        (t) =>
          t.description.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filterType !== "all") {
      data = data.filter((t) => t.type === filterType);
    }

    if (filterCategory !== "all") {
      data = data.filter((t) => t.category === filterCategory);
    }

    switch (sortBy) {
      case "date_asc":
        data.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      case "date_desc":
        data.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case "amount_asc":
        data.sort((a, b) => a.amount - b.amount);
        break;
      case "amount_desc":
        data.sort((a, b) => b.amount - a.amount);
        break;
      default:
        break;
    }

    return data;
  }, [allTransactions, search, filterType, filterCategory, sortBy]);

  const totalIncome = allTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = allTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalBalance = totalIncome - totalExpenses;

  const addTransaction = (txn) => {
    setAllTransactions((prev) => [
      { ...txn, id: Date.now() },
      ...prev,
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        search,
        setSearch,
        filterType,
        setFilterType,
        filterCategory,
        setFilterCategory,
        sortBy,
        setSortBy,
        darkMode,
        setDarkMode,
        filteredTransactions,
        allTransactions,
        totalIncome,
        totalExpenses,
        totalBalance,
        addTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
