import React, { useState } from 'react';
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
  const [fanlarExpanded, setFanlarExpanded] = useState(false);

  if (!isOpen) return null;

  const isActive = (path: string) => location.pathname === path;

  const subjects = [
    { title: "Psixologiya", icon: "🧠", path: "/topics?category=psixologiya" },
    { title: "Pedagogika", icon: "👨‍🏫", path: "/topics?category=pedagogika" },
    { title: "Tarbiya", icon: "🌱", path: "/topics?category=tarbiya" },
    { title: "Oilaviy tarbiya", icon: "👨‍👩‍👧", path: "/topics?category=oila" },
  ];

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

            {/* 2. Fanlar (Accordion) */}
            <div className="space-y-1">
              <button
                onClick={() => setFanlarExpanded(!fanlarExpanded)}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl text-base font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
              >
                <span>Fanlar</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${fanlarExpanded ? 'rotate-90 text-indigo-500' : ''}`} />
              </button>

              {fanlarExpanded && (
                <div className="pl-4 space-y-1 pt-1 border-l-2 border-slate-100 dark:border-slate-800 ml-3">
                  {subjects.map((sub) => (
                    <Link
                      key={sub.title}
                      to={sub.path}
                      onClick={onClose}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <span className="text-base">{sub.icon}</span>
                      <span>{sub.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Mavzular */}
            <Link
              to="/topics"
              onClick={onClose}
              className={`flex items-center justify-between p-3.5 rounded-2xl text-base font-semibold transition-all ${
                isActive('/topics')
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
