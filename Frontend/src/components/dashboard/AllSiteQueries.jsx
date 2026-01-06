import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", solved: 1200, unsolved: 600, pending: 300 },
  { day: "Tue", solved: 1400, unsolved: 500, pending: 400 },
  { day: "Wed", solved: 1100, unsolved: 700, pending: 350 },
  { day: "Thu", solved: 1500, unsolved: 400, pending: 450 },
  { day: "Fri", solved: 1300, unsolved: 650, pending: 500 },
  { day: "Sat", solved: 1000, unsolved: 800, pending: 200 },
  { day: "Sun", solved: 1600, unsolved: 300, pending: 250 },
];

const AllSiteQueries = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-full flex flex-col">

      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-800">All Site Queries</h3>
        <p className="text-sm text-gray-500">Weekly overview</p>
      </div>

      {/* Chart */}
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <XAxis dataKey="day" />
            <YAxis domain={[0, 2000]} /> {/* Set max according to your data */}
            <Tooltip />
            <Line
              type="monotone"
              dataKey="solved"
              stroke="#22c55e"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="unsolved"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="pending"
              stroke="#2563EB"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          <span>Solved</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-500 rounded-full"></span>
          <span>Unsolved</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
          <span>Pending</span>
        </div>
      </div>
    </div>
  );
};

export default AllSiteQueries;
