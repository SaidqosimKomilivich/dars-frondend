import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  brandName?: string;
}

export const Logo: React.FC<LogoProps> = ({ brandName = "TarbiyaHub" }) => {
  return (
    <Link
      to="/"
      className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-xl transition-all"
      aria-label="TarbiyaHub Bosh sahifasiga o'tish"
    >
      {/* Icon Badge */}
      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-emerald-400 flex items-center justify-center text-xl shadow-md shadow-indigo-500/20 group-hover:scale-105 group-hover:shadow-indigo-500/30 transition-all duration-200 shrink-0">
        🧠
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <span className="text-xl sm:text-22 font-extrabold text-slate-900 dark:text-slate-50 tracking-tight font-sans group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
          {brandName}
        </span>
      </div>
    </Link>
  );
};
