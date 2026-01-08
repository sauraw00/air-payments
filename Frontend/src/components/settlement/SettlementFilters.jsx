import React from "react";

const SettlementFilters = ({ filters, setFilters }) => {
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

    setFilters({ ...filters, fromDate: startDate, toDate: endDate });
  };

  return (
    <div className="mb-8 space-y-6">
      {/* Filter By Section */}
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-gray-700 whitespace-nowrap">Filter By:</label>
        <select
          className="border border-gray-300 px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
          value={filters.filterBy}
          onChange={(e) =>
            setFilters({ ...filters, filterBy: e.target.value })
          }
        >
          <option>Payment Date</option>
          <option>Settlement Date</option>
        </select>
      </div>

      {/* Payment Date Section */}
      <div className="space-y-3">
        {/* Payment Date Label - Block Level */}
        <label className="block text-sm font-medium text-gray-700">Payment Date:</label>
        
        {/* Date Inputs Row */}
        <div className="flex items-center gap-3">
          <input
            type="date"
            className="border border-gray-300 px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            value={filters.fromDate || ""}
            onChange={(e) =>
              setFilters({ ...filters, fromDate: e.target.value })
            }
          />
          <input
            type="date"
            className="border border-gray-300 px-4 py-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
            value={filters.toDate || ""}
            onChange={(e) =>
              setFilters({ ...filters, toDate: e.target.value })
            }
          />
        </div>
      </div>

      {/* Search & Quick Filters Row */}
      <div className="flex items-center justify-between gap-4">
        {/* Search Button - Left Aligned */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md text-sm font-medium transition-colors shadow-sm">
          Search
        </button>

        {/* Quick Date Filter Buttons - Right Aligned */}
        <div className="flex items-center gap-2 flex-wrap">
          {["Today", "Yesterday", "This Week", "Last Week", "This Month", "Last Month"].map(
            (btn) => (
              <button
                key={btn}
                onClick={() => handleQuickDate(btn)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shadow-sm"
              >
                {btn}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default SettlementFilters;
