import React from 'react';
import StatsCard from '../components/dashboard/StatsCard';
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap';
import QueriesDonut from "../components/dashboard/QueriesDonut";
import TopQueryThemes from "../components/dashboard/TopQueryThemes";
import AllSiteQueries from '../components/dashboard/AllSiteQueries';
import ProductDropdown from '../components/common/ProductDropdown';
import { QUERY_STATS } from '../data/mockData';

const Dashboard = () => {
  return (
    <div className="flex-1 bg-gray-50 p-4">
      {/* Dashboard Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
          <ProductDropdown />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {QUERY_STATS.map((stat, idx) => (
          <StatsCard key={idx} {...stat} />
        ))}
      </div>

     {/* Row 1: Heatmap + AllSiteQueries */}
    <div className="flex gap-4 mb-6 h-[380px]">
      <div className="flex-[2]">
            <ActivityHeatmap />
      </div>
    <div className="flex-[1]">
          <AllSiteQueries />
    </div>
    </div>

       {/* Row 2: QueriesDonut + TopQueryThemes */}
       <div className="flex gap-4 h-[380px]">
             <QueriesDonut />
            <TopQueryThemes />
       </div>


    </div>
  );
};

export default Dashboard;