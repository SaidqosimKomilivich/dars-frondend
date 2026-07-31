import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
        isDark ? 'bg-slate-800' : 'bg-slate-200'
      }`}
      role="switch"
      aria-checked={isDark}
      aria-label="Mavzu rejimini o'zgartirish (Light / Dark)"
      title={isDark ? "Yorug' rejimga o'tish" : "Tungi rejimga o'tish"}
    >
      {/* Moving Knob */}
      <span
        className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white dark:bg-slate-900 shadow-md ring-0 transition duration-300 ease-in-out flex items-center justify-center ${
          isDark ? 'translate-x-6' : 'translate-x-0'
        }`}
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500 fill-amber-500/20" />
        )}
      </span>
    </button>
  );
};
