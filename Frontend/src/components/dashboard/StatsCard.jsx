import React from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

const StatsCard = ({ label, value, change, icon , trend}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-4">
        {/* ICON CIRCLE */}
        <div
          className={`rounded-full flex items-center justify-center `}
        >
          <img
             src={icon}
             alt={label}
             className="w-12 h-12 object-contain"
            // style={{ maxWidth: '80%', maxHeight: '80%' }}
          />

        </div>
        <div>
          <p className="text-md text-gray-600 mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
        </div>

      </div>

     {(trend || change) && (
  <div className="flex items-center gap-1 justify-end">
    {trend === "up" ? (
      <ArrowUp size={16} className="text-green-600 rotate-45" />
    ) : trend === "down" ? (
      <ArrowDown size={16} className="text-red-600 rotate-45" />
    ) : null}

    {change && (
      <span
        className={`text-sm font-medium ${
          trend === "up" ? "text-green-600" : "text-red-600"
        }`}
      >
        {change}
      </span>
    )}
  </div>
)}

    </div>
  );
};



export default StatsCard; 