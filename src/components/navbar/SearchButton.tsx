import React from 'react';
import { Search, Command } from 'lucide-react';

interface SearchButtonProps {
  onClick: () => void;
}

export const SearchButton: React.FC<SearchButtonProps> = ({ onClick }) => {
  const isMac = typeof window !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0;

  return (
    <button
      onClick={onClick}
      className="group p-2.5 sm:px-3 sm:py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100/60 dark:bg-slate-800/50 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 transition-all duration-200 flex items-center gap-2 text-xs font-medium cursor-pointer"
      title="Qidirish (Ctrl + K)"
      aria-label="Command Palette qidiruvini ochish"
    >
      <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 group-hover:text-indigo-500 transition-colors" />
      <span className="hidden lg:inline text-slate-500 dark:text-slate-400 font-sans">Qidiruv...</span>

      <div className="hidden sm:flex items-center gap-0.5 text-[10px] font-mono text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded-md shadow-2xs">
        <span>{isMac ? '⌘' : 'Ctrl'}</span>
        <span>K</span>
      </div>
    </button>
  );
};
