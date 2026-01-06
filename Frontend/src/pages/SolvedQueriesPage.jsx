import React, { useState } from 'react';
import { Search, Calendar, ChevronDown, Plus, Trash2 } from 'lucide-react';
import { SOLVED_QUERIES } from '../data/mockData'; // ensure correct path

const SolvedQueriesPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered queries
  const filteredQueries = SOLVED_QUERIES.filter(q =>
    q.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.id.includes(searchQuery)
  );

  return (
    <div className="flex-1 bg-[#F9FAFB] p-0">
      <div className="max-w-7xl mx-auto">

        {/* Top Card: Search + Filters */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-4">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search queries"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-[#E5E7EB] rounded-md focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>

            {/* Filters */}
            <button className="flex items-center gap-2 px-4 py-2.5 border border-[#E5E7EB] rounded-md hover:bg-[#F3F4F6] transition-colors">
              <Calendar className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">All Time</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-[#E5E7EB] rounded-md hover:bg-[#F3F4F6] transition-colors">
              <span className="text-sm font-medium text-gray-700">All Categories</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-[#E5E7EB] rounded-md hover:bg-[#F3F4F6] transition-colors">
              <span className="text-sm font-medium text-gray-700">All Priorities</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Card: Recent Solved Queries Table */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          {/* Heading */}
          <h2 className="text-2xl font-semibold text-[#111827] mb-4">Recent Solved Queries</h2>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E5E7EB]">
              {/* Table Head */}
              <thead className="bg-[#F3F4F6]">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-medium text-[#6B7280] uppercase tracking-wider">
                    Ticket Id
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-[#6B7280] uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-[#6B7280] uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-[#6B7280] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-[#6B7280] uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-medium text-[#6B7280] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="bg-white divide-y divide-[#E5E7EB]">
                {filteredQueries.map((query) => (
                  <tr key={query.id} className="hover:bg-[#F3F4F6] transition-colors">
                    <td className="px-6 py-4 text-sm text-[#111827]">{query.id}</td>
                    <td className="px-6 py-4 text-sm text-[#111827]">{query.name}</td>
                    <td className="px-6 py-4 text-sm text-[#6B7280]">{query.email}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[#D1FAE5] text-[#065F46]">
                        {query.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#6B7280]">{query.created}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-[#F3F4F6] rounded-md transition-colors">
                          <Plus className="w-4 h-4 text-[#6B7280]" />
                        </button>
                        <button className="p-2 hover:bg-[#F3F4F6] rounded-md transition-colors">
                          <Trash2 className="w-4 h-4 text-[#6B7280]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SolvedQueriesPage;
