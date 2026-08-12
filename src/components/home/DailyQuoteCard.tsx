import React, { useState } from 'react';
import { Quote, RefreshCw, Sparkles } from 'lucide-react';

interface DailyQuoteCardProps {
  quotes?: any[];
}

export const DailyQuoteCard: React.FC<DailyQuoteCardProps> = ({ quotes }) => {
  const defaultQuotes = [
    {
      text: "O'zining his-tuyg'ularini anglay olgan inson boshqalarni tushunish va boshqarish qudratiga ega bo'ladi.",
      author: "Daniele Goleman",
      role: "Emotsional Intellekt Muallifi",
    },
    {
      text: "Tarbiyaning eng katta siri — o'z-o'zini tarbiya qilish va shaxsiy namuna bo'lishdadir.",
      author: "Lev Vigotskiy",
      role: "Psixolog hamda Pedagog",
    },
    {
      text: "Siz o'zgartira oladigan yagona narsa — o'z fikrlaringiz va ularga bo'lgan munosabatingizdir.",
      author: "Viktor Frankl",
      role: "Logoterapiya Asoschisi",
    },
    {
      text: "Inson intellekti faqat bilimlar bilan emas, balki muammolarni hal qilish qobiliyati bilan o'lchanadi.",
      author: "Jan Piazhe",
      role: "Rivojlanish Psixologi",
    },
  ];

  const list = (quotes && quotes.length > 0) ? quotes : defaultQuotes;
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextQuote = () => {
    setCurrentIndex((prev) => (prev + 1) % list.length);
  };

  const active = list[currentIndex % list.length] || defaultQuotes[0];

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-slate-900 to-slate-950 border border-indigo-500/20 p-8 text-white shadow-xl">
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left Quote Icon */}
        <div className="flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 shrink-0">
            <Quote className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Kun Psixologik Iqtibosi</span>
            </div>
            <p className="text-base sm:text-lg font-medium text-slate-100 italic leading-relaxed max-w-3xl">
              "{active.text}"
            </p>
            <div className="text-xs text-slate-400">
              <strong className="text-white font-semibold">{active.author}</strong> — {active.role}
            </div>
          </div>
        </div>

        {/* Refresh button */}
        <button
          onClick={nextQuote}
          className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/15 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5 text-indigo-300" />
          <span>Boshqa iqtibos</span>
        </button>
      </div>
    </section>
  );
};
