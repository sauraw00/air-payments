// src/pages/TransactionDetails.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { transactionAPI } from "../services/api";

const TransactionDetails = () => {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTransactionDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log("🔍 Fetching transaction details for:", transactionId);
        const transactionData = await transactionAPI.getTransactionById(transactionId);
        console.log("✅ Transaction details response:", transactionData);
        
        if (!transactionData) {
          setError("Transaction not found");
        } else {
          setTransaction(transactionData);
        }
      } catch (error) {
        console.error("❌ Error fetching transaction details:", error);
        const errorMessage = error.userMessage || 
                            error.response?.data?.message || 
                            error.message || 
                            "Failed to fetch transaction details";
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    if (transactionId) {
      fetchTransactionDetails();
    } else {
      setError("Transaction ID is required");
      setLoading(false);
    }
  }, [transactionId]);

  const getStatusColor = (status) => {
    if (!status) return "bg-gray-500 text-white";
    const statusUpper = status.toUpperCase();
    if (statusUpper === "SUCCESS") {
      return "bg-green-500 text-white";
    } else if (statusUpper === "FAILED") {
      return "bg-red-500 text-white";
    } else if (statusUpper === "PENDING" || statusUpper === "PROCESSING") {
      return "bg-orange-500 text-white";
    }
    return "bg-gray-500 text-white";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      const date = new Date(dateString);
      return date.toLocaleString("en-IN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
    } catch (error) {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/transactions")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="font-medium">Back to Transactions</span>
          </button>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h1 className="text-2xl font-semibold text-gray-800">Transaction Details</h1>
            </div>
            <div className="px-6 py-12 text-center">
              <div className="text-gray-600">Loading transaction details...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/transactions")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="font-medium">Back to Transactions</span>
          </button>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h1 className="text-2xl font-semibold text-gray-800">Transaction Details</h1>
            </div>
            <div className="px-6 py-12 text-center">
              <div className="text-red-600 font-semibold mb-2">Error</div>
              <div className="text-gray-600">{error}</div>
              <div className="mt-4 text-sm text-gray-500">
                Transaction ID: {transactionId}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!transaction) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate("/transactions")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="font-medium">Back to Transactions</span>
          </button>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h1 className="text-2xl font-semibold text-gray-800">Transaction Details</h1>
            </div>
            <div className="px-6 py-12 text-center">
              <div className="text-gray-600">Transaction not found</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate("/transactions")}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="font-medium">Back to Transactions</span>
        </button>

        {/* Transaction Details Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Card Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-semibold text-gray-800">Transaction Details</h1>
          </div>

          {/* Card Body */}
          <div className="px-6 py-6">
            <div className="space-y-4">
              {/* Transaction ID */}
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Transaction ID</span>
                <span className="text-sm font-semibold text-gray-800">
                  {transaction.platformTransactionId || transaction.transactionId || "-"}
                </span>
              </div>

              {/* Merchant ID */}
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Merchant ID</span>
                <span className="text-sm font-semibold text-gray-800">
                  {transaction.userId || "-"}
                </span>
              </div>

              {/* Transaction Type */}
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Transaction Type</span>
                <span className="text-sm font-semibold text-gray-800">UPI</span>
              </div>

              {/* Transaction Date & Time */}
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Transaction Date & Time</span>
                <span className="text-sm font-semibold text-gray-800">
                  {formatDate(transaction.createdAt)}
                </span>
              </div>

              {/* Amount */}
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Amount</span>
                <span className="text-lg font-bold text-gray-800">
                  {transaction.amount !== null && transaction.amount !== undefined
                    ? `₹ ${transaction.amount.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })} ${transaction.currency || "INR"}`
                    : "-"}
                </span>
              </div>

              {/* Transaction Status */}
              <div className="flex justify-between items-center py-3 border-b border-gray-100">
                <span className="text-sm font-medium text-gray-600">Transaction Status</span>
                <span
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold ${getStatusColor(
                    transaction.status
                  )}`}
                >
                  {transaction.status ? transaction.status.toUpperCase() : "-"}
                </span>
              </div>

              {/* UTR Number */}
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-medium text-gray-600">UTR Number</span>
                <span className="text-sm font-semibold text-gray-800">
                  {transaction.utr || "-"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetails;
