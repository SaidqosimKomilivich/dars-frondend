import { useState, useEffect, FC } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Eye, Calendar, Search, ArrowRight, Sparkles, Layers, Clock } from 'lucide-react';
import { Category, Topic } from '../types';
import { fetchPublicCategories, fetchPublicTopics } from '../services/api';
import { formatDate } from '../utils/dateFormatter';

export const TopicsPage: FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedCat, setSelectedCat] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Default rich subject visual card data with images
  const defaultSubjectsData = [
    {
      id: 'sub-psixologiya',
      title: "Umumiy va Amaliy Psixologiya",
      description: "Inson ruhiyati, emotsional intellekt, xulq-atvor va ruhiy barqarorlik bo'yicha asosiy fan.",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
      hours: 12,
      count: 24,
    },
    {
      id: 'sub-pedagogika',
      title: "Pedagogik Mahorat va Metodika",
      description: "Zamonaviy ta'lim metodlari, sinfda muloqot va interaktiv mashg'ulotlarni tashkil etish.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=800&q=80",
      hours: 9,
      count: 18,
    },
    {
      id: 'sub-tarbiya',
      title: "Shaxsiy Rivojlanish va Liderlik",
      description: "O'z-o'zini intizomga solish, maqsadlar qo'yish va shaxsiy yetakchilik qobiliyatlarini oshirish.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      hours: 10,
      count: 20,
    },
    {
      id: 'sub-oila',
      title: "Oilaviy Tarbiya va Psixologiya",
      description: "Oila munosabatlari, nizolarni hal qilish va farzand tarbiyasida sog'lom ijtimoiy muhit.",
      image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=800&q=80",
      hours: 8,
      count: 15,
    },
  ];

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const [cats, tops] = await Promise.all([
          fetchPublicCategories(),
          fetchPublicTopics(selectedCat || undefined),
        ]);
        setCategories(cats);
        setTopics(tops);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [selectedCat]);

  const filteredTopics = topics.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.summary?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-10 pb-16">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl space-y-4">
        <div className="relative z-10 max-w-3xl space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            Ta'lim Yo'nalishlari
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Tizimga Kiritilgan Fanlar Ro'yxati
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            "Psixologik Tarbiya" platformasi fanlari bo'yicha nazariy va amaliy o'quv materiallari, darsliklar hamda tavsiyalar.
          </p>
        </div>

        {/* Ambient Glow Background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* 1. Fanlar Ro'yxati Grid (Subject Cards with Images) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <span>Fanlar Katalogi</span>
          </h2>
          <span className="text-xs text-slate-400 font-medium">Barcha ochiq fanlar</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {defaultSubjectsData.map((subj) => (
            <div
              key={subj.id}
              onClick={() => setSelectedCat(selectedCat === subj.id ? '' : subj.id)}
              className={`group relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-500/50 transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                selectedCat === subj.id ? 'ring-2 ring-indigo-500 border-indigo-500' : ''
              }`}
            >
              {/* Subject Image Cover */}
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={subj.image}
                  alt={subj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-md text-[11px] font-semibold text-white border border-white/20 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-indigo-400" />
                  <span>{subj.hours} soat</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 space-y-2 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {subj.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {subj.description}
                  </p>
                </div>

                <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>{subj.count} ta mavzu</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Mavzular Ro'yxati Section */}
      <div className="space-y-5 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              <span>O'quv Mavzulari</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tanlangan fan bo'yicha barcha o'quv materiallari hamda darsliklar
            </p>
          </div>

          {/* Search Box */}
          <div className="relative min-w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Mavzular ichidan qidirish..."
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Topics List Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-900/60 animate-pulse" />
            ))}
          </div>
        ) : filteredTopics.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900/50 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-2">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-300">Mavzular yuklanmoqda</h3>
            <p className="text-xs text-slate-500">Kategoriyalarni tanlab o'quv materiallarini ko'rishingiz mumkin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTopics.map((topic) => (
              <Link
                key={topic.id}
                to={`/topic/${topic.slug}`}
                className="group p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 transition-all flex flex-col justify-between hover:shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(topic.created_at)}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded">
                      <Eye className="w-3.5 h-3.5" />
                      {topic.views_count}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                    {topic.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
                    {topic.summary || "Mavzuning to'liq matnini o'qish uchun bosing..."}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Mavzuni o'qish</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
