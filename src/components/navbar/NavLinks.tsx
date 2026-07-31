import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { SubjectDropdown } from './SubjectDropdown';

export const NavLinks: React.FC = () => {
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;
  const isFanlarActive = location.pathname.startsWith('/topics') && location.search.includes('category=');

  return (
    <nav className="relative hidden md:flex items-center gap-1.5 font-sans">
      {/* 1. Bosh sahifa */}
      <Link
        to="/"
        className={`relative px-4 py-2 text-15 font-medium rounded-xl transition-all duration-200 ${
          isActive('/')
            ? 'text-slate-900 dark:text-white font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
        }`}
      >
        <span>Bosh sahifa</span>
        {isActive('/') && (
          <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-in fade-in duration-200" />
        )}
      </Link>

      {/* 2. Fanlar Dropdown */}
      <div
        className="relative"
        onMouseEnter={() => setDropdownOpen(true)}
      >
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className={`relative px-4 py-2 text-15 font-medium rounded-xl transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
            isFanlarActive || dropdownOpen
              ? 'text-slate-900 dark:text-white font-semibold bg-slate-100/80 dark:bg-slate-800/60'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
          }`}
          aria-expanded={dropdownOpen}
        >
          <span>Fanlar</span>
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-indigo-500' : ''}`} />
          {isFanlarActive && (
            <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-in fade-in duration-200" />
          )}
        </button>

        <SubjectDropdown
          isOpen={dropdownOpen}
          onClose={() => setDropdownOpen(false)}
        />
      </div>

      {/* 3. Mavzular */}
      <Link
        to="/topics"
        className={`relative px-4 py-2 text-15 font-medium rounded-xl transition-all duration-200 ${
          isActive('/topics') && !isFanlarActive
            ? 'text-slate-900 dark:text-white font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
        }`}
      >
        <span>Mavzular</span>
        {isActive('/topics') && !isFanlarActive && (
          <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-in fade-in duration-200" />
        )}
      </Link>
    </nav>
  );
};
