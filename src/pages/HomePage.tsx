import { useState, useEffect, FC } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Eye, ArrowRight, Sparkles, Filter, Search } from 'lucide-react';
import { Category, Topic } from '../types';
import { fetchPublicCategories, fetchPublicTopics } from '../services/api';
import { formatDate } from '../utils/dateFormatter';

export const HomePage: FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [cats, tops] = await Promise.all([
          fetchPublicCategories(),
          fetchPublicTopics(selectedCategory),
        ]);
        setCategories(cats);
        setTopics(tops);
      } catch (err) {
        console.error("Error loading home page data:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [selectedCategory]);

  const filteredTopics = topics.filter((t) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (t.summary && t.summary.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-br from-emerald-800 via-teal-900 to-slate-900 dark:from-slate-900 dark:via-slate-850 dark:to-emerald-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-emerald-700/30 dark:border-slate-800">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-100">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Public Elektron Ta'lim Portali</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Psixologik Tarbiya va Shaxs Rivojlanishi Metodologiyasi
          </h1>
          <p className="text-emerald-100/90 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            Platformadagi barcha o'quv materiallari, nazariy ma'ruzalar, psixologik mashqlar, rasm, video va PDF darsliklar har bir o'quvchi uchun to'liq ochiq.
          </p>

          {/* Search Box */}
          <div className="relative max-w-xl pt-2">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-300 dark:text-slate-400" />
            <input
              type="text"
              placeholder="Mavzular yoki kalit so'zlarni qidiring..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-lg border border-white/20 text-white placeholder-emerald-200/60 dark:placeholder-slate-400 pl-12 pr-4 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all text-sm"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Filter className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Kategoriyalar bo'yicha filterlash</span>
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory(undefined)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
              selectedCategory === undefined
                ? 'bg-emerald-600 dark:bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-bold'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            Barchasi
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 dark:bg-emerald-500 text-white shadow-md shadow-emerald-500/20 font-bold'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </section>

      {/* Topics Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Mavjud O'quv Materiallari</h2>
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-200/70 dark:bg-slate-800 px-3 py-1 rounded-full">
            Jami: {filteredTopics.length} ta
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-64 bg-slate-200 dark:bg-slate-800/60 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : filteredTopics.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800">
            <BookOpen className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400 font-medium">Hozircha ushbu bo'limda mavzular topilmadi.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTopics.map((topic) => (
              <article
                key={topic.id}
                className="bg-white dark:bg-slate-900/80 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-xl hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 font-medium">
                      <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      {topic.views_count} marta ko'rildi
                    </span>
                    <span>{formatDate(topic.created_at)}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {topic.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-3 leading-relaxed">
                    {topic.summary || topic.content_html.replace(/<[^>]*>?/gm, '').substring(0, 140) + '...'}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 px-2.5 py-1 rounded-md">
                    Ochiq Material
                  </span>

                  <Link
                    to={`/topic/${topic.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors group-hover:translate-x-1 duration-200"
                  >
                    <span>O'qish</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
