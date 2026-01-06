import React from "react";
import { WEEK_DATA } from "../../data/mockData";

const ActivityHeatmap = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-800">Queries</h3>

        <div className="flex gap-2">
          {["1D", "5D", "1M", "3M", "All"].map((period) => (
            <button
              key={period}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                period === "1M"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Heatmap with Y Axis */}
      <div className="flex mt-6">
        {/* Y Axis */}
        <div className="flex flex-col justify-between text-xs text-gray-400 mr-4 h-[200px]">
          <span>1600</span>
          <span>1200</span>
          <span>800</span>
          <span>400</span>
          <span>0</span>
        </div>

        {/* Heatmap Grid */}
        <div className="flex justify-between flex-1">
          {WEEK_DATA.map((day, dayIndex) => (
            <div key={dayIndex} className="flex flex-col items-center">
              {/* Two columns per day */}
              <div className="flex gap-1 group relative">
                {day.grid.map((column, colIndex) => (
                  <div key={colIndex} className="flex flex-col gap-1">
                    {[...column].reverse().map((cell, cellIndex) => (
                      <div
                        key={cellIndex}
                        className={`w-6 h-6 rounded-md
                          ${cell === "green" && "bg-green-400"}
                          ${cell === "red" && "bg-red-400"}
                          ${cell === "gray" && "bg-gray-200"}
                        `}
                      />
                    ))}
                  </div>
                ))}

                {/* Tooltip */}
                <div className="hidden group-hover:block absolute -top-14 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs rounded px-3 py-2 z-20 whitespace-nowrap">
                  <div className="font-semibold">{day.day}</div>
                  <div>Solved: {day.solved}</div>
                  <div>Unsolved: {day.unsolved}</div>
                </div>
              </div>

              {/* Day label */}
              <span className="mt-2 text-xs text-gray-500">{day.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityHeatmap;
