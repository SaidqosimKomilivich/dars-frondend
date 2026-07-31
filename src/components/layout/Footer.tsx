import React from 'react';
import { BookOpen, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 py-12 mt-auto border-t border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 dark:bg-emerald-500 flex items-center justify-center text-white shadow-md">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-slate-900 dark:text-white font-bold text-base block">Psixologik Tarbiya</span>
              <span className="text-xs text-slate-500 dark:text-slate-400">Public O'quv Portal - Barcha materiallar ochiq</span>
            </div>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
            <span>Yaratilgan</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>Psixologiya ta'limi va ma'rifatini rivojlantirish uchun © {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
