import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export const NavLinks: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const isFanlarActive = location.pathname.startsWith('/topics') && location.search.includes('tab=subjects');
  const isMavzularActive = location.pathname === '/topics' && !location.search.includes('tab=subjects');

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

      {/* 2. Fanlar */}
      <Link
        to="/topics?tab=subjects"
        className={`relative px-4 py-2 text-15 font-medium rounded-xl transition-all duration-200 ${
          isFanlarActive
            ? 'text-slate-900 dark:text-white font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
        }`}
      >
        <span>Fanlar</span>
        {isFanlarActive && (
          <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-in fade-in duration-200" />
        )}
      </Link>

      {/* 3. Mavzular */}
      <Link
        to="/topics"
        className={`relative px-4 py-2 text-15 font-medium rounded-xl transition-all duration-200 ${
          isMavzularActive
            ? 'text-slate-900 dark:text-white font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/60 dark:hover:bg-slate-800/40'
        }`}
      >
        <span>Mavzular</span>
        {isMavzularActive && (
          <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-in fade-in duration-200" />
        )}
      </Link>
    </nav>
  );
};
