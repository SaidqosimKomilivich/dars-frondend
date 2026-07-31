import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Command, TrendingUp, Clock } from 'lucide-react';

interface QuickSearchProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  popularTags?: string[];
  onSelectTag?: (tag: string) => void;
}

export const QuickSearch: React.FC<QuickSearchProps> = ({
  searchQuery,
  onSearchChange,
  popularTags = ["Emotsiyalar", "Stressni boshqarish", "Oila va munosabatlar", "Pedagogik texnikalar", "Muloqot san'ati", "Shaxsiy motivatsiya"],
  onSelectTag,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem('recent_searches');
    return saved ? JSON.parse(saved) : ["Emotsional intellekt", "Pedagogika"];
  });

  // Handle '/' keyboard shortcut to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSearchSubmit = (term: string) => {
    onSearchChange(term);
    if (term.trim() && !recentSearches.includes(term.trim())) {
      const updated = [term.trim(), ...recentSearches.slice(0, 4)];
      setRecentSearches(updated);
      localStorage.setItem('recent_searches', JSON.stringify(updated));
    }
  };

  const clearSearch = () => {
    onSearchChange('');
    inputRef.current?.focus();
  };

  return (
    <section className="space-y-4">
      <div className="relative max-w-3xl mx-auto">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-slate-400 dark:text-slate-500 pointer-events-none" />
          
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit(searchQuery)}
            placeholder="Mavzu, video dars yoki test qidiring... (Fokuslash uchun '/' bosing)"
            className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base pl-12 pr-24 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
          />

          {searchQuery ? (
            <button
              onClick={clearSearch}
              className="absolute right-12 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : null}

          <div className="absolute right-4 hidden sm:flex items-center gap-1 text-[11px] font-mono text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-md">
            <Command className="w-3 h-3" />
            <span>/</span>
          </div>
        </div>

        {/* Tags & History bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 px-1 text-xs">
          {/* Popular Search Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none max-w-full">
            <span className="flex items-center gap-1 text-slate-400 dark:text-slate-500 font-medium shrink-0">
              <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
              Ommabop:
            </span>
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  handleSearchSubmit(tag);
                  onSelectTag?.(tag);
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200/60 dark:border-slate-800 transition-all shrink-0 cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Recent Searches Pills */}
          {recentSearches.length > 0 && !searchQuery && (
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400 dark:text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>Oxirgi:</span>
              {recentSearches.slice(0, 2).map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => onSearchChange(item)}
                  className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
