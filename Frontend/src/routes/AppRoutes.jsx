import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Transactions from "../pages/Transactions"; 
import SettlementHistory from "../pages/SettlementHistory";
import TransactionDetails from "../pages/TransactionDetails";

/**
 * Main routing configuration
 * Transactions and Settlement History pages
 */
const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout route */}
        <Route element={<Layout />}>
          {/* Root route - redirect to transactions */}
          <Route path="/" element={<Navigate to="/transactions" replace />} />
          
          {/* Transactions page */}
          <Route path="/transactions" element={<Transactions />} />
          
          {/* Transaction Details page */}
          <Route path="/transactions/:transactionId" element={<TransactionDetails />} />
          
          {/* Settlement History page */}
          <Route path="/settlement-history" element={<SettlementHistory />} />
        </Route>

        {/* Fallback - redirect to transactions */}
        <Route path="*" element={<Navigate to="/transactions" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;