import React from "react";
import ProductDropdown from '../components/common/ProductDropdown';
import { PENDING_QUERY_STATS } from '../data/mockData';
import StatsCard from '../components/dashboard/StatsCard';
import PendingQueriesPage from "./PendingQueriesPage";

const PendingQueries = () => {
  return (
    <div className="flex-1 bg-gray-50 p-4">
      {/* Dashboard Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Pending Queries</h2>
          <ProductDropdown />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {PENDING_QUERY_STATS.map((stat, idx) => (
          <StatsCard key={idx} {...stat} />
        ))}
      </div>

            <PendingQueriesPage/>
    </div>
  );
};

export default PendingQueries;
