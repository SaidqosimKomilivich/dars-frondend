import { useState, useEffect, FC } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, Eye, ArrowRight, Sparkles } from 'lucide-react';
import { Topic } from '../types';
import { fetchPublicTopics } from '../services/api';
import { formatDate } from '../utils/dateFormatter';

export const SearchPage: FC = () => {
  const [query, setQuery] = useState('');
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await fetchPublicTopics();
        setTopics(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const results = topics.filter((t) =>
    query.trim() === ''
      ? true
      : t.title.toLowerCase().includes(query.toLowerCase()) ||
        t.summary?.toLowerCase().includes(query.toLowerCase()) ||
        t.content_html.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">
      {/* Search Header */}
      <div className="text-center space-y-4 py-6">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" /> Tezbosh Qidiruv Tizimi
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">Mavzu va Ma'ruzalarni Qidirish</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Izlayotgan kalit so'zingizni kiriting va tegishli ma'ruza matnlari hamda multimedia resurslarini darhol toping.
        </p>

        {/* Input Bar */}
        <div className="relative max-w-2xl mx-auto pt-2">
          <Search className="w-5 h-5 text-emerald-600 dark:text-emerald-400 absolute left-4 top-6" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Masalan: shaxsiyat, emotsiya, muloqot, temperament..."
            className="w-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 focus:border-emerald-500 rounded-2xl pl-12 pr-4 py-4 text-base text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 shadow-xl focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <span>Natijalar Soni: {results.length} ta</span>
        <span>{query ? `"${query}" bo'yicha` : "Barcha mavzular"}</span>
      </div>

      {/* Results List */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 rounded-2xl bg-slate-200 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900/40 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
          <BookOpen className="w-12 h-12 text-slate-400 dark:text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-300">Hech narsa topilmadi</h3>
          <p className="text-xs text-slate-500">Iltimos, boshqa so'z bilan qayta urinib ko'ring.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((topic) => (
            <Link
              key={topic.id}
              to={`/topic/${topic.slug}`}
              className="group p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:shadow-xl dark:hover:shadow-emerald-500/5"
            >
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1 font-mono text-emerald-600 dark:text-emerald-400">
                    <Eye className="w-3.5 h-3.5" /> {topic.views_count} ko'rilgan
                  </span>
                  <span>•</span>
                  <span>{formatDate(topic.created_at)}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {topic.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {topic.summary || topic.content_html.replace(/<[^>]*>/g, '').slice(0, 160) + '...'}
                </p>
              </div>

              <div className="flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 px-4 py-2 rounded-xl group-hover:bg-emerald-600 group-hover:text-white dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950 transition-all shrink-0">
                <span>Ko'rish</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
