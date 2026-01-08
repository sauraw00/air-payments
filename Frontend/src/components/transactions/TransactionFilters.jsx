// src/components/transactions/TransactionFilters.jsx
import React from "react";
import { Search, X } from "lucide-react";

const TransactionFilters = ({ filters, setFilters, onSearch, onReset }) => {
  const handleChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleQuickDate = (period) => {
    const today = new Date();
    let startDate, endDate;

    switch (period) {
      case "Today":
        startDate = endDate = today.toISOString().split("T")[0];
        break;
      case "Yesterday":
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        startDate = endDate = yesterday.toISOString().split("T")[0];
        break;
      case "This Week":
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        startDate = weekStart.toISOString().split("T")[0];
        endDate = today.toISOString().split("T")[0];
        break;
      case "Last Week":
        const lastWeekStart = new Date(today);
        lastWeekStart.setDate(today.getDate() - today.getDay() - 7);
        const lastWeekEnd = new Date(lastWeekStart);
        lastWeekEnd.setDate(lastWeekStart.getDate() + 6);
        startDate = lastWeekStart.toISOString().split("T")[0];
        endDate = lastWeekEnd.toISOString().split("T")[0];
        break;
      case "This Month":
        startDate = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0];
        endDate = today.toISOString().split("T")[0];
        break;
      case "Last Month":
        const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
        startDate = lastMonth.toISOString().split("T")[0];
        endDate = lastMonthEnd.toISOString().split("T")[0];
        break;
      default:
        return;
    }

    const updatedFilters = { ...filters, startDate, endDate };
    setFilters(updatedFilters);
    
    // Automatically trigger search when quick date is selected
    if (onSearch) {
      onSearch(updatedFilters);
    }
  };

  const handleReset = () => {
    const defaultFilters = {
      transactionId: "",
      merchantName: "All",
      customerCode: "",
      createdBy: "All",
      status: "All",
      remark: "",
      startDate: "",
      endDate: "",
    };
    setFilters(defaultFilters);
    if (onReset) onReset();
  };

  const handleSearch = () => {
    if (onSearch) onSearch(filters);
  };

  return (
    <>
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Transaction ID */}
        <div>
          <label className="block text-sm font-medium mb-1">Transaction ID:</label>
          <input
            type="text"
            placeholder="E.g: Transaction ID"
            value={filters.transactionId || ""}
            onChange={(e) => handleChange("transactionId", e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Merchant Name Dropdown */}
        <div>
          <label className="block text-sm font-medium mb-1">Merchant Name:</label>
          <select
            value={filters.merchantName || "All"}
            onChange={(e) => handleChange("merchantName", e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option>All</option>
            <option>Merchant 1</option>
            <option>Merchant 2</option>
          </select>
        </div>

        {/* Customer Code */}
        <div>
          <label className="block text-sm font-medium mb-1">Customer Code:</label>
          <input
            type="text"
            placeholder="E.g: Customer Code"
            value={filters.customerCode || ""}
            onChange={(e) => handleChange("customerCode", e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Created By Dropdown */}
        <div>
          <label className="block text-sm font-medium mb-1">Created By:</label>
          <select
            value={filters.createdBy || "All"}
            onChange={(e) => handleChange("createdBy", e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option>All</option>
            <option>API</option>
            <option>User</option>
          </select>
        </div>

        {/* Status Dropdown */}
        <div>
          <label className="block text-sm font-medium mb-1">Status:</label>
          <select
            value={filters.status || "All"}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          >
            <option>All</option>
            <option>SUCCESS</option>
            <option>PENDING</option>
            <option>FAILED</option>
          </select>
        </div>

        {/* Remark */}
        <div>
          <label className="block text-sm font-medium mb-1">Remark:</label>
          <input
            type="text"
            placeholder="E.g: Remark"
            value={filters.remark || ""}
            onChange={(e) => handleChange("remark", e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Transaction Date */}
        <div className="col-span-3">
          <label className="block text-sm font-medium mb-1">Transaction Date:</label>
          <div className="flex gap-2 items-center">
            <input
              type="date"
              value={filters.startDate || ""}
              onChange={(e) => handleChange("startDate", e.target.value)}
              className="border border-gray-300 rounded px-3 py-2"
            />
            <span className="text-gray-500">to</span>
            <input
              type="date"
              value={filters.endDate || ""}
              onChange={(e) => handleChange("endDate", e.target.value)}
              className="border border-gray-300 rounded px-3 py-2"
            />

            {/* Quick buttons */}
            <div className="flex gap-1.5 ml-4 flex-nowrap items-center">
              {["Today", "Yesterday", "This Week", "Last Week", "This Month", "Last Month"].map((label) => (
                <button
                  key={label}
                  onClick={() => handleQuickDate(label)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-2 py-1.5 rounded text-xs font-medium whitespace-nowrap"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search / Reset Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleSearch}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <Search size={18} />
          Search
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>
    </>
  );
};

export default TransactionFilters;
