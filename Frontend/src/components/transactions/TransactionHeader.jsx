// src/components/transactions/TransactionHeader.jsx
import React from "react";
import { Download } from "lucide-react";

const TransactionHeader = ({ onExportCSV, transactions = [], filters = {} }) => {
  const handleExportCSV = async () => {
    if (onExportCSV) {
      onExportCSV();
      return;
    }

    // Default CSV export functionality - fetch all data with current filters
    try {
      // Import API service
      const { transactionAPI } = await import("../../services/api");
      
      // Prepare filters for export (get all records, not paginated)
      const exportParams = {
        page: 1,
        limit: 10000, // Large limit to get all records
      };

      // Add all active filters
      if (filters.transactionId && filters.transactionId.trim() !== "") {
        exportParams.transactionId = filters.transactionId.trim();
        exportParams.platformTransactionId = filters.transactionId.trim();
      }
      if (filters.merchantName && filters.merchantName !== "All") {
        exportParams.merchantName = filters.merchantName;
      }
      if (filters.customerCode && filters.customerCode.trim() !== "") {
        exportParams.customerCode = filters.customerCode.trim();
      }
      if (filters.createdBy && filters.createdBy !== "All") {
        exportParams.createdBy = filters.createdBy;
      }
      if (filters.status && filters.status !== "All") {
        exportParams.status = filters.status.toUpperCase();
      }
      if (filters.remark && filters.remark.trim() !== "") {
        exportParams.remark = filters.remark.trim();
      }
      if (filters.startDate && filters.startDate.trim() !== "") {
        exportParams.startDate = filters.startDate.trim();
      }
      if (filters.endDate && filters.endDate.trim() !== "") {
        exportParams.endDate = filters.endDate.trim();
      }

      // Fetch all transactions with filters
      const response = await transactionAPI.getTransactions(exportParams);
      
      let allTransactions = [];
      if (Array.isArray(response)) {
        allTransactions = response;
      } else if (response.data) {
        allTransactions = response.data;
      } else {
        allTransactions = response.transactions || [];
      }

      if (allTransactions.length === 0) {
        alert("No transactions to export");
        return;
      }

      // Convert transactions to CSV format
      const headers = ["#", "Transaction ID", "Reference ID", "Amount", "Status", "Date", "UTR"];
      const csvRows = [
        headers.join(","),
        ...allTransactions.map((txn, index) => {
          const row = [
            index + 1,
            txn.platformTransactionId || "-",
            txn.referenceId || "-",
            txn.amount ? `₹${txn.amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-",
            txn.status ? txn.status.toUpperCase() : "-",
            txn.createdAt ? new Date(txn.createdAt).toLocaleString("en-IN") : "-",
            txn.utr || "-"
          ];
          return row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(",");
        })
      ];

      const csvContent = csvRows.join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      
      link.setAttribute("href", url);
      link.setAttribute("download", `transactions_${new Date().toISOString().split("T")[0]}.csv`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error exporting CSV:", error);
      alert("Failed to export CSV. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Transaction List
      </h1>

      <button 
        onClick={handleExportCSV}
        className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
      >
        <Download size={18} />
        Export CSV
      </button>
    </div>
  );
};

export default TransactionHeader;
