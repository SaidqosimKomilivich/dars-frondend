import React from 'react';
import { Tag } from 'lucide-react';

interface PopularCategoriesChipsProps {
  categories: string[];
  activeCategory?: string;
  onSelectCategory: (category?: string) => void;
}

export const PopularCategoriesChips: React.FC<PopularCategoriesChipsProps> = ({
  categories = ["Stress", "Muloqot", "Oila", "Pedagogika", "Psixologiya", "Liderlik", "Tarbiya", "Emotsiyalar", "Nevrozlar", "Motivatsiya"],
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <Tag className="w-4 h-4 text-indigo-500" />
        <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
          Ommabop Mavzu Yo'nalishlari
        </h3>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        <button
          onClick={() => onSelectCategory(undefined)}
          className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
            activeCategory === undefined
              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
          }`}
        >
          Barcha Kategoriyalar
        </button>

        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(isActive ? undefined : cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              #{cat}
            </button>
          );
        })}
      </div>
    </section>
  );
};
