import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, Search, ChevronRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onOpenSearch }) => {
  const location = useLocation();

  if (!isOpen) return null;

  const isActive = (path: string) => location.pathname === path;
  const isFanlarActive = location.pathname.startsWith('/topics') && location.search.includes('tab=subjects');
  const isMavzularActive = location.pathname === '/topics' && !location.search.includes('tab=subjects');

  return (
    <div className="fixed inset-0 z-50 md:hidden bg-black/60 backdrop-blur-md animate-in fade-in duration-200 flex flex-col">
      {/* Drawer Header */}
      <div className="flex items-center justify-between h-18 px-6 bg-white/95 dark:bg-[#09090B]/95 border-b border-slate-200 dark:border-slate-800">
        <Link to="/" onClick={onClose} className="flex items-center gap-2 font-extrabold text-lg text-slate-900 dark:text-white">
          <span>🧠</span>
          <span>TarbiyaHub</span>
        </Link>

        <button
          onClick={onClose}
          className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Drawer Body */}
      <div className="flex-1 bg-white/95 dark:bg-[#09090B]/95 px-6 py-6 overflow-y-auto space-y-6 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Quick Search Button in Mobile */}
          <button
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 font-medium text-sm border border-slate-200 dark:border-slate-700"
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-indigo-500" />
              <span>Materiallarni qidirish...</span>
            </div>
            <span className="text-xs text-slate-400 font-mono">⌘K</span>
          </button>

          {/* Navigation Links */}
          <nav className="space-y-2 pt-2">
            {/* 1. Bosh sahifa */}
            <Link
              to="/"
              onClick={onClose}
              className={`flex items-center justify-between p-3.5 rounded-2xl text-base font-semibold transition-all ${
                isActive('/')
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/50'
                  : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>Bosh sahifa</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>

            {/* 2. Fanlar */}
            <Link
              to="/topics?tab=subjects"
              onClick={onClose}
              className={`flex items-center justify-between p-3.5 rounded-2xl text-base font-semibold transition-all ${
                isFanlarActive
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/50'
                  : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>Fanlar</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>

            {/* 3. Mavzular */}
            <Link
              to="/topics"
              onClick={onClose}
              className={`flex items-center justify-between p-3.5 rounded-2xl text-base font-semibold transition-all ${
                isMavzularActive
                  ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/50'
                  : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>Mavzular</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
          </nav>
        </div>

        {/* Drawer Footer: Theme Controls */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Tungi / Yorug' rejim</span>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
};
