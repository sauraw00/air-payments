import React from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = ({ activeMenu }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      {/* Navbar */}
      <div className="sticky top-0 z-50">
        <Navbar />
      </div>

      {/* Main Section: Sidebar + Main Content */}
      <div className="flex flex-1 w-full pt-4">

        {/* Sidebar */}
        <div className="w-64 flex-shrink-0 bg-white shadow-md flex flex-col mt-4 rounded-xl">
          {/* Pass activeMenu to Sidebar for dynamic highlight */}
          <Sidebar active={activeMenu} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col ml-2 mr-2 overflow-auto">
          {/* Outlet will render page-specific content */}
          <Outlet />
        </div>

      </div>
    </div>
  );
};

export default Layout;
