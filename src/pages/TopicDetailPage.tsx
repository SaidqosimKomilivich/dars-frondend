import { useState, useEffect, FC } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Eye, Calendar, Folder, ArrowRight, Share2, Clock, Check } from 'lucide-react';
import { TopicWithMedia } from '../types';
import { fetchPublicTopicBySlug } from '../services/api';
import { MediaViewer } from '../components/common/MediaViewer';

import { formatDate } from '../utils/dateFormatter';

export const TopicDetailPage: FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<TopicWithMedia | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!slug) return;
    const loadTopic = async () => {
      setLoading(true);
      try {
        const res = await fetchPublicTopicBySlug(slug);
        setData(res);
      } catch (err: any) {
        setError(err.response?.data?.message || "Mavzuni yuklashda xatolik yuz berdi");
      } finally {
        setLoading(false);
      }
    };
    loadTopic();
    window.scrollTo(0, 0);
  }, [slug]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-12 space-y-6">
        <div className="h-8 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 animate-pulse w-3/4 rounded-xl"></div>
        <div className="h-4 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 animate-pulse w-1/4 rounded-lg"></div>
        <div className="h-96 bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 animate-pulse rounded-3xl"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{error || "Mavzu topilmadi"}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">Izlanayotgan mavzu bekor qilingan yoki manzili o'zgargan bo'lishi mumkin.</p>
        <Link
          to="/topics"
          className="inline-flex items-center gap-2 text-sm font-bold text-white bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-500 dark:hover:bg-emerald-400 px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-emerald-500/20"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Barcha mavzularga qaytish</span>
        </Link>
      </div>
    );
  }

  // O'qish vaqti hisoblash (word count / 200)
  const textOnly = data.content_html.replace(/<[^>]*>/g, '');
  const wordCount = textOnly.trim().split(/\s+/).length;
  const readTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <article className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Navigation Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Link
            to="/topics"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Mavzular ro'yxati</span>
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? "Nusxalandi!" : "Ulashish"}</span>
          </button>
        </div>

        {/* Title & Metadata */}
        <div className="space-y-3 pt-2">
          {data.category_name && (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase tracking-wider">
              <Folder className="w-3.5 h-3.5" />
              {data.category_name}
            </span>
          )}

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {data.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400 pt-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              {formatDate(data.created_at)}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              {data.views_count} marta o'qildi
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              ~{readTimeMinutes} daqiqa mutolaa
            </span>
          </div>
        </div>
      </div>

      {/* Main HTML Content */}
      <div className="bg-white dark:bg-slate-900/90 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        {data.summary && (
          <div className="bg-slate-50 dark:bg-slate-950/80 border-l-4 border-emerald-500 p-5 rounded-r-2xl text-slate-800 dark:text-slate-200 text-sm italic leading-relaxed">
            {data.summary}
          </div>
        )}

        <div
          className="prose dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-emerald-600 dark:prose-a:text-emerald-400 leading-relaxed text-slate-800 dark:text-slate-200"
          dangerouslySetInnerHTML={{ __html: data.content_html }}
        />
      </div>

      {/* Media Attachments Section (Images, Videos, PDFs) */}
      <MediaViewer files={data.media_files} />

      {/* Previous Topic & Next Topic Navigation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        {data.prev_topic ? (
          <Link
            to={`/topic/${data.prev_topic.slug}`}
            className="group p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col space-y-1"
          >
            <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform text-emerald-600 dark:text-emerald-400" />
              Oldingi Mavzu
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
              {data.prev_topic.title}
            </span>
          </Link>
        ) : (
          <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/40 text-xs text-slate-500 dark:text-slate-600 flex items-center">
            Birinchi mavzu
          </div>
        )}

        {data.next_topic ? (
          <Link
            to={`/topic/${data.next_topic.slug}`}
            className="group p-5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all flex flex-col items-end text-right space-y-1"
          >
            <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
              Keyingi Mavzu
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-emerald-600 dark:text-emerald-400" />
            </span>
            <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
              {data.next_topic.title}
            </span>
          </Link>
        ) : (
          <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-800/40 text-xs text-slate-500 dark:text-slate-600 flex items-center justify-end">
            Oxirgi mavzu
          </div>
        )}
      </div>
    </article>
  );
};
