import React from 'react';
import { Search } from 'lucide-react';

interface SearchButtonProps {
  onClick: () => void;
}

export const SearchButton: React.FC<SearchButtonProps> = ({ onClick }) => {
  const isMac = typeof window !== 'undefined' && navigator.platform.toUpperCase().indexOf('MAC') >= 0;

  return (
    <button
      onClick={onClick}
      className="group w-44 sm:w-56 lg:w-64 h-10 px-3.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500/50 transition-all duration-200 flex items-center justify-between text-xs font-medium cursor-pointer shadow-2xs"
      title="Materiallarni qidirish (Ctrl + K)"
      aria-label="Command Palette qidiruvini ochish"
    >
      <div className="flex items-center gap-2.5 text-slate-500 dark:text-slate-400 overflow-hidden">
        <Search className="w-4 h-4 text-indigo-500 shrink-0" />
        <span className="truncate font-sans text-xs">Materiallarni qidirish...</span>
      </div>

      <div className="hidden sm:flex items-center gap-0.5 text-[10px] font-mono text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded-md shadow-2xs shrink-0">
        <span>{isMac ? '⌘' : 'Ctrl'}</span>
        <span>K</span>
      </div>
    </button>
  );
};
