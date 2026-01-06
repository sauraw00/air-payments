import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Dashboard from '../pages/Dashboard';
import SolvedQueries from "../pages/SolvedQueries";
import PendingQueries from "../pages/PendingQueries";

/**
 * Main routing configuration
 * Add more routes as your app grows
 */
const AppRoutes = () => {
  return (
    <BrowserRouter>
     <Routes>
  {/* Layout route */}
  <Route element={<Layout />}>
    <Route path="/" element={<Dashboard />} />
    <Route path="/solved-queries" element={<SolvedQueries />} />
    <Route path="/pending-queries" element={<PendingQueries />} />
  </Route>

  {/* Fallback */}
  <Route path="*" element={<Navigate to="/" replace />} />
</Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;