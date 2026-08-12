import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Video, FileText, Calendar, ArrowUpRight } from 'lucide-react';
import { formatDate } from '../../utils/dateFormatter';

interface LatestContentTimelineProps {
  items?: any[];
}

export const LatestContentTimeline: React.FC<LatestContentTimelineProps> = ({ items }) => {
  const defaultItems = [
    {
      id: 'item-1',
      title: "Stress va Xavotirni Boshqarish Metodologiyasi (PDF Qo'llanma)",
      type: 'pdf',
      category: 'Metodika',
      date: '2026-07-31',
      link: '/topics',
    },
    {
      id: 'item-2',
      title: "Pedagogik Mahorat: O'quvchilarda Diqqatni Jamlash Texnikasi",
      type: 'lesson',
      category: 'Pedagogika',
      date: '2026-07-30',
      link: '/topics',
    },
    {
      id: 'item-3',
      title: "Emotsional Intellektni Rivojlantirish Amaliyotlari",
      type: 'video',
      category: 'Psixologiya',
      date: '2026-07-29',
      link: '/topics',
    },
    {
      id: 'item-4',
      title: "Oila Muhitida Sog'lom Muloqot Tamoyillari",
      type: 'article',
      category: 'Oila',
      date: '2026-07-27',
      link: '/topics',
    },
  ];

  const list = (items && items.length > 0) ? items : defaultItems;

  const getTypeBadge = (type: string) => {
    switch (type) {
      case 'video':
        return (
          <span className="p-2 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 animate-fade-in">
            <Video className="w-4 h-4" />
          </span>
        );
      case 'pdf':
        return (
          <span className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20 animate-fade-in">
            <FileText className="w-4 h-4" />
          </span>
        );
      default:
        return (
          <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 animate-fade-in">
            <BookOpen className="w-4 h-4" />
          </span>
        );
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Eng So'nggi Qo'shilgan Materiallar
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Platformaga har kuni yangi darslar, videolar va uslubiy qo'llanmalar kiritiladi
          </p>
        </div>
      </div>

      {/* Timeline container */}
      <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 pl-6 space-y-6">
        {list.map((item) => (
          <div key={item.id} className="relative group">
            {/* Timeline dot / icon */}
            <div className="absolute -left-[41px] top-1">
              {getTypeBadge(item.type)}
            </div>

            {/* Card Content */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 hover:border-indigo-500/50 hover:shadow-lg transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    {formatDate(item.date)}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {item.title}
                </h3>
              </div>

              <Link
                to={item.link || '/topics'}
                className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 bg-slate-100 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 px-3.5 py-2 rounded-xl transition-all"
              >
                <span>O'tish</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
