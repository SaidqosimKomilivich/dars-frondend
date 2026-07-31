import React from 'react';
import { Link } from 'react-router-dom';

interface SubjectItem {
  icon: string;
  title: string;
  description: string;
  path: string;
  badge?: string;
}

interface SubjectDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SubjectDropdown: React.FC<SubjectDropdownProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const subjects: SubjectItem[] = [
    {
      icon: "🧠",
      title: "Psixologiya",
      description: "Inson ruhiyati, emotsional intellekt va shaxs psixologiyasi.",
      path: "/topics?category=psixologiya",
    },
    {
      icon: "👨‍🏫",
      title: "Pedagogika",
      description: "Zamonaviy ta'lim metodikasi va o'qitish texnologiyalari.",
      path: "/topics?category=pedagogika",
    },
    {
      icon: "🌱",
      title: "Tarbiya",
      description: "Axloqiy va ruhiy rivojlanish, shaxsiy o'sish prinsiplari.",
      path: "/topics?category=tarbiya",
    },
    {
      icon: "👨‍👩‍👧",
      title: "Oilaviy tarbiya",
      description: "Oila munosabatlari, farzand tarbiyasi va ko'mak.",
      path: "/topics?category=oila",
    },
  ];

  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 sm:w-96 rounded-2xl bg-white/95 dark:bg-[#09090B]/95 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl p-3 space-y-1.5 z-50 animate-in fade-in zoom-in-95 duration-200"
      onMouseLeave={onClose}
    >
      <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        Asosiy Fan Yo'nalishlari
      </div>

      <div className="grid grid-cols-1 gap-1">
        {subjects.map((item) => (
          <Link
            key={item.title}
            to={item.path}
            onClick={onClose}
            className="group flex items-start gap-3 p-3 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition-all duration-150"
          >
            <div className="text-2xl p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 group-hover:scale-110 transition-transform shrink-0">
              {item.icon}
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                {item.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
