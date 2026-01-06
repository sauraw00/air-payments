import React from 'react';
import { Search, LayoutDashboard, CheckCircle,  Clock } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen p-4 mt-6 rounded-xl">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Find Something"
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      
      {/* Navigation */}
      <nav  className="space-y-4">
        <button className="w-full flex items-center gap-3 px-4 py-3 bg-[#D9D9D9] text-gray-600 rounded-lg font-medium
         transition-all duration-200
         hover:bg-[#FFFDF7] hover:scale-[1.02] hover:shadow-md">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </button>

       <NavLink
               to="/solved-queries"
              className={({ isActive }) =>
                 `w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all
             ${isActive
                    ? 'bg-[#D9D9D9]  text-gray-600'
                : 'bg-[#D9D9D9]  text-gray-600 hover:bg-[#FFFDF7] hover:scale-[1.02] hover:shadow-md'}`
               }
             >
        <CheckCircle size={20} />
       <span>Solved Queries</span>
      </NavLink>


 {/* Pending Queries */}
                <NavLink
                 to="/pending-queries"
                  className={({ isActive }) =>
                 `w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all
                  ${isActive
                    ? 'bg-[#D9D9D9]  text-gray-600'
                    : 'bg-[#D9D9D9]  text-gray-600 hover:bg-[#FFFDF7] hover:scale-[1.02] hover:shadow-md'}`
                        }
                    >
                   <Clock size={20} />
                  <span>Pending Queries</span>
               </NavLink>


      </nav>
    </aside>
  );
};

export default Sidebar;