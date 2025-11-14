/**
 * Navbar Component
 * Top navigation bar with logo and user menu
 */
import React, { useState } from 'react';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="bg-blue-900 text-white px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between shadow-md">
      {/* Left: Logo */}
      <Logo />

      {/* Right: Profile Menu */}
      <div className="relative">
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-2 hover:opacity-80 transition"
        >
          <span className="text-base sm:text-lg">👤</span>
          <span className="text-xs sm:text-sm font-medium hidden sm:inline">Profile Menu</span>
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg py-2 z-50">
            <button 
              onClick={() => {
                console.log('Edit Profile clicked');
                setIsDropdownOpen(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-blue-50 transition flex items-center gap-2"
            >
              <span>✏️</span>
              <span className="text-sm font-medium">Edit Profile</span>
            </button>
            
            <div className="border-t border-gray-200 my-1"></div>
            
            <button 
              onClick={() => {
                console.log('Logout clicked');
                setIsDropdownOpen(false);
              }}
              className="w-full text-left px-4 py-2 hover:bg-red-50 transition flex items-center gap-2 text-red-600"
            >
              <span>🚪</span>
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
