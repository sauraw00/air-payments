// src/components/transactions/TransactionTable.jsx
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useTable, useSortBy } from "react-table";
import { useNavigate } from "react-router-dom";
import { transactionAPI } from "../../services/api";

const TransactionTable = ({ filters = {}, onStatusFilterChange, onTransactionsUpdate }) => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize] = useState(50);
  const [totalPages, setTotalPages] = useState(0);

  // Normalize status filter
  const normalizeStatusForAPI = (status) => {
    if (status === "All" || !status) return "All";
    return status.toUpperCase();
  };

  const normalizeStatusForDisplay = (status) => {
    if (status === "All" || !status) return "All";
    const statusMap = { "SUCCESS": "SUCCESS", "PENDING": "PENDING", "FAILED": "FAILED" };
    return statusMap[status.toUpperCase()] || status.toUpperCase();
  };

  const [statusFilter, setStatusFilter] = useState(
    filters.status ? normalizeStatusForDisplay(filters.status) : "All"
  );

  // Update status filter when filters prop changes
  useEffect(() => {
    if (filters.status && filters.status !== statusFilter) {
      const normalizedStatus = normalizeStatusForDisplay(filters.status);
      if (normalizedStatus !== statusFilter) {
        setStatusFilter(normalizedStatus);
      }
    }
  }, [filters.status, statusFilter]);

  // Fetch API data
  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = {
          page: pageIndex + 1,
          limit: pageSize,
        };

        if (filters.transactionId?.trim()) {
          params.transactionId = filters.transactionId.trim();
          params.platformTransactionId = filters.transactionId.trim();
        }
        if (filters.merchantName && filters.merchantName !== "All") params.merchantName = filters.merchantName;
        if (filters.customerCode?.trim()) params.customerCode = filters.customerCode.trim();
        if (filters.createdBy && filters.createdBy !== "All") params.createdBy = filters.createdBy;
        const statusToUse = statusFilter !== "All" ? statusFilter : (filters.status && filters.status !== "All" ? filters.status : null);
        if (statusToUse && statusToUse !== "All") params.status = normalizeStatusForAPI(statusToUse);
        if (filters.remark?.trim()) params.remark = filters.remark.trim();
        if (filters.startDate?.trim()) params.startDate = filters.startDate.trim();
        if (filters.endDate?.trim()) params.endDate = filters.endDate.trim();

        console.log("🔍 Fetching Transactions - Page:", pageIndex + 1, "| Params:", params);

        const response = await transactionAPI.getTransactions(params);

        // ✅ Updated pagination handling
        let transactionsData = [];
        let calculatedTotalPages = 1;
        let currentPage = pageIndex + 1;

        if (response.data) transactionsData = response.data;

        if (response.pagination) {
          calculatedTotalPages = response.pagination.totalPages || 1;
          currentPage = response.pagination.currentPage || currentPage;
        }

        setTransactions(transactionsData);
        setTotalPages(calculatedTotalPages);
        setPageIndex(currentPage - 1);

        if (onTransactionsUpdate) onTransactionsUpdate(transactionsData);

      } catch (error) {
        console.error("Error fetching transactions:", error);
        let errorMessage = error.userMessage || error.response?.data?.message || "Failed to fetch transactions";
        if (error.connectionError) {
          errorMessage += ` (API URL: ${import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api'})`;
        }
        setError(errorMessage);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [filters, statusFilter, pageIndex, pageSize]);

  // Reset to first page when filters change
  const prevFiltersRef = useRef(null);
  useEffect(() => {
    if (prevFiltersRef.current === null) {
      prevFiltersRef.current = { ...filters };
      return;
    }

    const filtersChanged = 
      prevFiltersRef.current.transactionId !== filters.transactionId ||
      prevFiltersRef.current.merchantName !== filters.merchantName ||
      prevFiltersRef.current.customerCode !== filters.customerCode ||
      prevFiltersRef.current.createdBy !== filters.createdBy ||
      prevFiltersRef.current.status !== filters.status ||
      prevFiltersRef.current.remark !== filters.remark ||
      prevFiltersRef.current.startDate !== filters.startDate ||
      prevFiltersRef.current.endDate !== filters.endDate;

    if (filtersChanged) setPageIndex(0);

    prevFiltersRef.current = { ...filters };
  }, [filters]);

  // Table columns
  const columns = useMemo(
    () => [
      { Header: "#", Cell: ({ row }) => <span className="whitespace-nowrap text-xs">{row.index + 1}</span>, required: true },
      { Header: "Transaction ID", accessor: "platformTransactionId", required: true, Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value || "-"}</span> },
      { Header: "Reference ID", accessor: "referenceId", required: true, Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value || "-"}</span> },
      { Header: "Amount", accessor: "amount", required: true, Cell: ({ value }) => (<span className="whitespace-nowrap text-xs">{value != null ? `₹ ${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-"}</span>) },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            <span className="text-xs">Status</span>
            <select
              value={statusFilter}
              onChange={(e) => {
                const newStatus = e.target.value;
                setStatusFilter(newStatus);
                if (onStatusFilterChange) onStatusFilterChange(newStatus);
              }}
              onClick={(e) => e.stopPropagation()}
              className="border border-gray-300 rounded px-1.5 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">All</option>
              <option value="SUCCESS">SUCCESS</option>
              <option value="PENDING">PENDING</option>
              <option value="FAILED">FAILED</option>
            </select>
          </div>
        ),
        accessor: "status",
        required: true,
        Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value ? value.toUpperCase() : "-"}</span>,
      },
      { Header: "Date", accessor: "createdAt", required: true, Cell: ({ value }) => (<span className="whitespace-nowrap text-xs">{value ? new Date(value).toLocaleString("en-IN", { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) : "-"}</span>) },
      { Header: "UTR", accessor: "utr", required: false, Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value || "-"}</span> },
    ],
    [statusFilter]
  );

  const { getTableProps, getTableBodyProps, headerGroups, prepareRow } = useTable(
    { columns, data: transactions, manualPagination: true, pageCount: totalPages },
    useSortBy
  );

  if (loading) return <div className="p-4 bg-white rounded shadow"><div className="text-center py-8 text-gray-700">Loading transactions...</div></div>;
  if (error) return <div className="p-4 bg-white rounded shadow"><div className="text-center py-8 text-red-600">{error}</div></div>;
  if (transactions.length === 0) return <div className="p-4 bg-white rounded shadow"><div className="text-center py-8 text-gray-500">No transactions found</div></div>;

  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="overflow-x-auto">
        <table {...getTableProps()} className="min-w-full border border-collapse">
          <thead className="bg-gray-100 text-left">
            {headerGroups.map((headerGroup) => {
              const { key, ...headerGroupProps } = headerGroup.getHeaderGroupProps();
              return (
                <tr key={key} {...headerGroupProps}>
                  {headerGroup.headers.map((column) => {
                    const { key: columnKey, ...headerProps } = column.getHeaderProps();
                    return (
                      <th key={columnKey} {...headerProps} className="px-2 py-1.5 text-xs font-semibold text-gray-700 border-b border-gray-300">
                        {column.render("Header")}
                      </th>
                    );
                  })}
                </tr>
              );
            })}
          </thead>
          <tbody {...getTableBodyProps()}>
            {transactions.map((rowData, rowIndex) => {
              const rowNumber = pageIndex * pageSize + rowIndex + 1;
              const transactionId = rowData.platformTransactionId || rowData.transactionId;

              return (
                <tr key={rowIndex} onClick={() => transactionId && navigate(`/transactions/${encodeURIComponent(transactionId)}`)} className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
                  {columns.map((column, colIndex) => {
                    let cellContent;
                    if (column.Header === "#") cellContent = <span className="whitespace-nowrap text-xs">{rowNumber}</span>;
                    else if (column.Cell) {
                      const cellValue = column.accessor ? rowData[column.accessor] : null;
                      cellContent = column.Cell({ value: cellValue, row: { index: rowIndex, original: rowData } });
                    } else {
                      const cellValue = column.accessor ? rowData[column.accessor] : null;
                      cellContent = <span className="whitespace-nowrap text-xs">{cellValue || "-"}</span>;
                    }
                    return <td key={colIndex} className="px-2 py-1.5 text-xs text-gray-700 whitespace-nowrap">{cellContent}</td>;
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">
          Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
          {totalPages > 0 && ` (Page ${pageIndex + 1} of ${totalPages})`}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (pageIndex > 0) setPageIndex(pageIndex - 1); }}
            disabled={pageIndex === 0 || loading}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 px-2">{pageIndex + 1} / {totalPages || 1}</span>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (pageIndex < totalPages - 1) setPageIndex(pageIndex + 1); }}
            disabled={pageIndex >= totalPages - 1 || loading || totalPages === 0}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;
