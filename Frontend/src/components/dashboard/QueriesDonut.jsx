// src/components/Cards/QueriesDonut.jsx
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Solved Queries", value: 65, color: "#22C55E" },
  { name: "Pending Queries", value: 20, color: "#7C3AED" },
  { name: "Unsolved Queries", value: 15, color: "#EF4444" },
];

const TOTAL_QUERIES = "5.1K";

const QueriesDonut = () => {
  return (
    <div className="flex-[1] bg-white rounded-xl p-5 shadow-sm border border-gray-200 flex flex-col h-full">
      {/* Header */}
      <h3 className="text-base font-semibold text-gray-800 mb-3">
        Queries Percentage
      </h3>

      {/* Donut Chart */}
      <div className="relative flex-1 flex items-center justify-center">
        <div className="w-[170px] h-[170px] relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={62}
                outerRadius={78}
                paddingAngle={3}
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-bold text-gray-900">
              {TOTAL_QUERIES}
            </span>
            <span className="text-xs text-gray-500">
              Total Queries
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-col gap-2 text-xs text-gray-600">
        {data.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="flex-1">{item.name}</span>
            <span className="font-medium">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueriesDonut;
