/**
 * Sidebar Component
 * Left sidebar navigation menu
 */
import React from 'react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';

interface SidebarProps {
  activeMenu: MenuItem;
  onMenuChange: (menu: MenuItem) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeMenu, onMenuChange }) => {
  return (
    <aside className="w-full md:w-56 md:min-h-full bg-white border-b md:border-b-0 md:border-r border-gray-200 shadow-sm">
      <ul className="flex flex-row md:flex-col gap-0 overflow-x-auto md:overflow-x-visible">
        {MENU_ITEMS.map((item) => (
          <li key={item} className="flex-1 md:flex-none min-w-max md:min-w-0">
            <button
              onClick={() => onMenuChange(item as MenuItem)}
              className={`w-full px-3 sm:px-4 py-3 text-center md:text-left font-medium transition whitespace-nowrap md:whitespace-normal border-b-4 md:border-b-0 md:border-l-4 text-xs sm:text-sm md:text-base ${
                activeMenu === item
                  ? 'bg-blue-700 text-white border-blue-500'
                  : 'text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
};
