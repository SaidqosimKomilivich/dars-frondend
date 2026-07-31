import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight, Eye, Sparkles, ChevronRight } from 'lucide-react';
import { Topic } from '../../types';

interface FeaturedTopicsCarouselProps {
  topics: Topic[];
}

export const FeaturedTopicsCarousel: React.FC<FeaturedTopicsCarouselProps> = ({ topics }) => {
  // If topics empty, generate rich fallback topics
  const demoFeatured = [
    {
      id: 'ft-1',
      slug: 'emotsional-intellekt-asoslari',
      title: "Emotsional Intellekt: Hissiyotlarni Boshqarish San'ati",
      summary: "O'z va o'zgalar tuyg'ularini tushunish, empatiya hamda ruhiy barqarorlikni shakllantirish bo'yicha amaliy qo'llanma.",
      views_count: 3420,
      created_at: '2026-07-28',
      category: 'Psixologiya',
      read_time: '8 daqiqa',
      difficulty: "Boshlang'ich",
      bgGradient: 'from-blue-600 via-indigo-700 to-purple-800',
    },
    {
      id: 'ft-2',
      slug: 'stress-va-depressiya-profilaktikasi',
      title: "Stress va Nevrozlar Profilaktikasi",
      summary: "Kundalik taranglik, ruhiy charchoq va xavotir sindromlarini bartaraf etishning samarali metodikalari.",
      views_count: 2890,
      created_at: '2026-07-25',
      category: 'Ruhiy Salomatlik',
      read_time: '12 daqiqa',
      difficulty: "O'rta",
      bgGradient: 'from-teal-600 via-emerald-700 to-slate-900',
    },
    {
      id: 'ft-3',
      slug: 'oila-tarbiyasida-psixologik-yondashuv',
      title: "Farzand Tarbiyasida Zamonaviy Psixologiya",
      summary: "Ota-ona va farzand o'rtasidagi ishonchli muloqot hamda o'smirlik davridagi inqirozlarni yengib o'tish.",
      views_count: 4150,
      created_at: '2026-07-20',
      category: 'Oila Tarbiyasi',
      read_time: '10 daqiqa',
      difficulty: "Boshlang'ich",
      bgGradient: 'from-amber-600 via-orange-700 to-rose-900',
    },
    {
      id: 'ft-4',
      slug: 'pedagogik-nizolarni-hal-etish',
      title: "Jamoada va Sinfda Nizolarni Hal Etish",
      summary: "Konstruktiz muloqot usullari, nizoli vaziyatlarda murosaga kelish va neytral vositachilik.",
      views_count: 1980,
      created_at: '2026-07-15',
      category: 'Pedagogika',
      read_time: '15 daqiqa',
      difficulty: "Yuqori",
      bgGradient: 'from-purple-600 via-pink-700 to-slate-900',
    },
  ];

  const itemsToDisplay = topics.length > 0
    ? topics.slice(0, 6).map((topic, idx) => ({
        id: topic.id,
        slug: topic.slug,
        title: topic.title,
        summary: topic.summary || topic.content_html.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...',
        views_count: topic.views_count,
        created_at: topic.created_at,
        category: 'Tavsiya etiladi',
        read_time: `${6 + (idx * 2)} daqiqa`,
        difficulty: idx % 2 === 0 ? "Boshlang'ich" : "O'rta",
        bgGradient: demoFeatured[idx % demoFeatured.length].bgGradient,
      }))
    : demoFeatured;

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Tavsiya Etilgan Tanlangan Mavzular
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Eng ko'p o'qilgan va mutaxassislar tomonidan tavsiya etilgan qo'llanmalar
            </p>
          </div>
        </div>

        <Link
          to="/topics"
          className="hidden sm:flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:gap-2 transition-all"
        >
          <span>Barcha mavzular</span>
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Horizontal Netflix Style Scroll Container */}
      <div className="flex gap-5 overflow-x-auto pb-4 pt-1 scrollbar-none snap-x snap-mandatory">
        {itemsToDisplay.map((item) => (
          <div
            key={item.id}
            className="snap-start shrink-0 w-80 sm:w-96 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-500/50 transition-all duration-300 group flex flex-col justify-between"
          >
            {/* Top Cover Visual */}
            <div className={`relative h-44 bg-gradient-to-tr ${item.bgGradient} p-5 flex flex-col justify-between overflow-hidden`}>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              
              {/* Badges */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[11px] font-bold text-white bg-white/20 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.category}
                </span>

                <span className="text-[11px] font-semibold text-amber-200 bg-black/30 backdrop-blur-md px-2.5 py-0.5 rounded-md">
                  {item.difficulty}
                </span>
              </div>

              {/* Views */}
              <div className="relative z-10 flex items-center gap-1.5 text-xs text-white/90 font-medium">
                <Eye className="w-3.5 h-3.5 text-white" />
                <span>{item.views_count} marta ko'rildi</span>
              </div>
            </div>

            {/* Card Content */}
            <div className="p-6 space-y-3 flex-grow flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {item.summary}
                </p>
              </div>

              {/* Action Footer */}
              <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  {item.read_time} o'qish
                </span>

                <Link
                  to={`/topic/${item.slug}`}
                  className="px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 font-semibold text-xs transition-all flex items-center gap-1.5"
                >
                  <span>O'qish</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
