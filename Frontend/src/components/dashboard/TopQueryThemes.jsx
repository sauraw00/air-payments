// src/components/Cards/TopQueryThemes.jsx
import React from "react";
import {
  ShieldCheck,
  CreditCard,
  Smartphone,
  User,
  BadgeCheck,
} from "lucide-react";

const data = [
  {
    name: "App Login Issues",
    count: 50,
    status: "Unsolved",
    progress: 40,
    color: "red",
    icon: Smartphone,
  },
  {
    name: "Payment Errors",
    count: 150,
    status: "Unsolved",
    progress: 30,
    color: "red",
    icon: CreditCard,
  },
  {
    name: "Ride OTP Failure",
    count: 150,
    status: "Solved",
    progress: 90,
    color: "green",
    icon: ShieldCheck,
  },
  {
    name: "Profile Update",
    count: 450,
    status: "Solved",
    progress: 100,
    color: "green",
    icon: User,
  },
  {
    name: "Verification Issue",
    count: 750,
    status: "Unsolved",
    progress: 60,
    color: "red",
    icon: BadgeCheck,
  },
];

const TopQueryThemes = () => {
  return (
    <div className="flex-[1.5] bg-white rounded-xl p-5 shadow-sm border border-gray-200 flex flex-col h-full">
      {/* Header */}
      <h3 className="text-base font-semibold text-gray-800 mb-3">
        Top Query Themes (This Week)
      </h3>

      {/* Column headers */}
      <div className="grid grid-cols-[2fr_1fr_2fr] text-xs text-gray-500 px-3 mb-2 rounded-lg bg-sky-50">
        <span className="font-medium">Theme</span>
        <span className="font-medium">Count</span>
        <span className="font-medium">Status</span>
      </div>

      {/* Rows */}
      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {data.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="grid grid-cols-[2fr_1fr_2fr] items-center bg-gray-50 rounded-lg px-3 py-2"
            >
              {/* Theme */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 flex items-center justify-center rounded-lg ${
                    item.color === "green"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  <Icon size={18} />
                </div>
                <span className="text-sm font-medium text-gray-800">
                  {item.name}
                </span>
              </div>

              {/* Count */}
              <span className="text-sm font-medium text-gray-700">
                {item.count}
              </span>

              {/* Status */}
              <div>
                <span
                  className={`text-xs font-medium ${
                    item.color === "green"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {item.status} ({item.progress}%)
                </span>
                <div className="mt-1 h-1.5 w-full rounded-full bg-gray-200">
                  <div
                    className={`h-1.5 rounded-full ${
                      item.color === "green"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopQueryThemes;
