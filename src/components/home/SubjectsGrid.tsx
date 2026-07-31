import React from 'react';
import { BookOpen, Clock, ArrowRight, Brain, Heart, Users, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { Category } from '../../types';

interface SubjectsGridProps {
  categories: Category[];
  selectedCategory?: string;
  onSelectCategory: (categoryId?: string) => void;
}

export const SubjectsGrid: React.FC<SubjectsGridProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  // Map icons dynamically
  const getSubjectIcon = (index: number) => {
    const icons = [Brain, Heart, Users, Compass, Layers, ShieldCheck, Sparkles, BookOpen];
    const IconComponent = icons[index % icons.length];
    return <IconComponent className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
  };

  // Sample static subjects if backend has empty list or for rich demo
  const sampleSubjects = [
    {
      id: 'sub-1',
      title: "Umumiy va Amaliy Psixologiya",
      description: "Inson ruhiyati, xulq-atvori va emotsional jarayonlarining asosiy qonuniyatlari.",
      topic_count: 24,
      hours: 12,
    },
    {
      id: 'sub-2',
      title: "Pedagogik Mahorat va Metodika",
      description: "Zamonaviy ta'lim metodlari, o'quvchilar bilan muloqot va interaktiv mashg'ulotlar.",
      topic_count: 18,
      hours: 9,
    },
    {
      id: 'sub-3',
      title: "Oila Psixologiyasi va Nikoh",
      description: "Oila munosabatlari, nizolarni hal qilish va sog'lom ijtimoiy muhit yaratish.",
      topic_count: 15,
      hours: 8,
    },
    {
      id: 'sub-4',
      title: "Shaxsiy Rivojlanish va Liderlik",
      description: "O'z-o'zini intizomga solish, maqsadlar qo'yish va yetakchilik qobiliyatini oshirish.",
      topic_count: 20,
      hours: 10,
    },
  ];

  const displayItems = categories.length > 0
    ? categories.map((cat, idx) => ({
        id: cat.id,
        title: cat.title,
        description: cat.description || "Ta'lim dasturi va metodologik tavsiyalar to'plami.",
        topic_count: 12 + ((idx * 5) % 15),
        hours: 6 + ((idx * 3) % 10),
      }))
    : sampleSubjects;

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Asosiy O'quv Fanlari va Yo'nalishlar
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Qiziqqan sohangizni tanlang va tizimli bilim olishni boshlang
          </p>
        </div>

        {selectedCategory && (
          <button
            onClick={() => onSelectCategory(undefined)}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Barchasini ko'rsatish
          </button>
        )}
      </div>

      {/* Grid: 4 cols Desktop, 2 cols Tablet, 1 col Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {displayItems.map((subject, index) => {
          const isSelected = selectedCategory === subject.id;

          return (
            <div
              key={subject.id}
              onClick={() => onSelectCategory(isSelected ? undefined : subject.id)}
              className={`group relative rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between border ${
                isSelected
                  ? 'bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 shadow-md shadow-indigo-500/10 ring-2 ring-indigo-500/20'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none'
              }`}
            >
              <div className="space-y-4">
                {/* Header Icon & Tag */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/50 group-hover:scale-110 transition-transform">
                    {getSubjectIcon(index)}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
                    {subject.topic_count} ta dars
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                  {subject.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {subject.description}
                </p>
              </div>

              {/* Footer Meta */}
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  ~{subject.hours} soat
                </span>

                <span className="flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
                  <span>Kirish</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
