import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 cursor-pointer select-none transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 shadow-2xs"
      title={isDark ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
      aria-label="Mavzu rejimini o'zgartirish"
    >
      {/* Sliding Highlight Knob */}
      <div
        className={`absolute w-7 h-7 rounded-lg bg-white dark:bg-slate-800 shadow-xs border border-slate-200/60 dark:border-slate-700/60 transition-transform duration-200 ease-out ${
          isDark ? 'translate-x-7' : 'translate-x-0'
        }`}
      />

      {/* Sun Icon (Light indicator) */}
      <div className="relative z-10 w-7 h-7 flex items-center justify-center">
        <Sun className={`w-4 h-4 text-amber-500 transition-opacity duration-200 ${!isDark ? 'opacity-100' : 'opacity-40'}`} />
      </div>

      {/* Moon Icon (Dark indicator) */}
      <div className="relative z-10 w-7 h-7 flex items-center justify-center">
        <Moon className={`w-4 h-4 text-indigo-400 transition-opacity duration-200 ${isDark ? 'opacity-100' : 'opacity-40'}`} />
      </div>
    </button>
  );
};
