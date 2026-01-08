// src/pages/Transactions.jsx
import React, { useState } from "react";
import TransactionHeader from "../components/transactions/TransactionHeader";
import TransactionFilters from "../components/transactions/TransactionFilters";
import TransactionTable from "../components/transactions/TransactionTable";

const Transactions = () => {
  const [filters, setFilters] = useState({
    transactionId: "",
    merchantName: "All",
    customerCode: "",
    createdBy: "All",
    status: "All",
    remark: "",
    startDate: "",
    endDate: "",
  });

  const [activeFilters, setActiveFilters] = useState(filters);
  const [transactions, setTransactions] = useState([]);

  const handleSearch = (searchFilters) => {
    // Reset to first page when searching
    setActiveFilters({ ...searchFilters });
    // Force table to refetch by updating filters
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
    setActiveFilters(defaultFilters);
  };

  const handleStatusFilterChange = (status) => {
    // Status filter uses uppercase values (SUCCESS, PENDING, FAILED) or "All"
    const updatedFilters = { ...activeFilters, status };
    setActiveFilters(updatedFilters);
    setFilters({ ...filters, status });
  };

  const handleExportCSV = () => {
    // This will be called by TransactionHeader
    // The actual export logic is in TransactionHeader component
    // We can pass transactions data if needed
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <TransactionHeader onExportCSV={handleExportCSV} transactions={transactions} filters={activeFilters} />
        <TransactionFilters
          filters={filters}
          setFilters={setFilters}
          onSearch={handleSearch}
          onReset={handleReset}
        />
      </div>

      <TransactionTable 
        filters={activeFilters} 
        onStatusFilterChange={handleStatusFilterChange}
        onTransactionsUpdate={setTransactions}
      />
    </div>
  );
};

export default Transactions;
