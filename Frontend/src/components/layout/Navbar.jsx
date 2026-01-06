import React, { useState } from 'react';
import {   ChevronDown } from 'lucide-react';
import bell from "../../assets/bell.svg";


const Navbar = () => {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#D9D9D9] flex items-center justify-center">
            <span className="text-white font-bold text-xl"></span>
          </div>
          <h1 className="text-xl font-bold text-gray-800">CRM</h1>
        </div>
        
        {/* User Actions */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
            <img
                src={bell}
                alt="Notifications"
                className="w-[45px] h-[45px] object-contain"
            />
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
                alt="User" 
                className="w-10 h-10  rounded-full object-cover border-2 border-gray-300"
              />
              <div className="text-left">
                 <p className="text-xs text-gray-500">@pawan24</p>
                <p className="text-sm font-medium text-gray-700">Pawan Kumar</p>
               
              </div>
              <ChevronDown size={16} className="text-gray-400" />
            </button>
            
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">Profile</button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">Settings</button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 text-red-600">Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;