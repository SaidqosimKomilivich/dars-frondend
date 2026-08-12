import React from 'react';
import { Sparkles, ArrowRight, Play, BookOpen, Users, Award, HelpCircle, FileText, Library, HeartHandshake, Settings, GraduationCap } from 'lucide-react';

const iconMap: Record<string, any> = {
  BookOpen,
  Users,
  Award,
  HelpCircle,
  FileText,
  Library,
  HeartHandshake,
  Settings,
  GraduationCap
};

const getIconComponent = (iconName: string) => {
  return iconMap[iconName] || BookOpen;
};

interface HeroBannerProps {
  onStartLearning: () => void;
  onWatchVideos: () => void;
  data?: any;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onStartLearning, onWatchVideos, data }) => {
  const badge = data?.badge || "Zamonaviy Psixologik Ta'lim Hubi";
  const title = data?.title || "Ruhiy Tarbiya va Shaxsiy Rivojlanish";
  const description = data?.description || "Ilmiy va amaliy psixologiya, pedagogik metodlar hamda shaxsiy o'sish bo'yicha interaktiv darsliklar, video qo'llanmalar va testlar to'plami.";
  const stats = data?.stats || [
    { label: "Materiallar", value: "120+ dars", icon: "BookOpen" },
    { label: "Foydalanuvchilar", value: "5,000+", icon: "Users" },
    { label: "Daraja", value: "Professional", icon: "Award" }
  ];
  const todayLessonTag = data?.today_lesson_tag || "Kun Darsligi";
  const todayLessonStatus = data?.today_lesson_status || "Faol";
  const todayLessonTitle = data?.today_lesson_title || "Emotsional Intellektni Rivojlantirish";
  const todayLessonQuote = data?.today_lesson_quote || "O'z hissiyotlaringizni tushunish — ruhiy sog'lomlikning birinchi qadamidir.";

  return (
    <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white border border-slate-800 p-8 sm:p-12 md:p-16 shadow-2xl transition-all duration-300">
      {/* Background Ambient Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 dark:bg-white/5 border border-white/15 backdrop-blur-md text-xs font-semibold text-indigo-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>{badge}</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] whitespace-pre-line">
            {title}
          </h1>

          {/* Subtitle */}
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onStartLearning}
              className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 transition-all flex items-center gap-2 group cursor-pointer"
            >
              <span>O'rganishni boshlash</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onWatchVideos}
              className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/10 transition-all flex items-center gap-2 cursor-pointer backdrop-blur-sm"
            >
              <Play className="w-4 h-4 text-emerald-400 fill-emerald-400" />
              <span>Video darslar</span>
            </button>
          </div>

          {/* Micro Stats Bar */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-md">
            {stats.slice(0, 3).map((item: any, idx: number) => {
              const IconComponent = getIconComponent(item.icon);
              return (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">{item.label}</p>
                    <p className="text-sm font-bold text-white">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right 3D Visual Card */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="relative w-full max-w-sm aspect-square rounded-3xl bg-gradient-to-tr from-indigo-950 via-slate-900 to-emerald-950 p-6 border border-white/10 shadow-2xl flex flex-col justify-between overflow-hidden group">
            {/* Ambient inner circle */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-indigo-500/30 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-emerald-500/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />

            {/* Floating Card Top */}
            <div className="relative z-10 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">{todayLessonTag}</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-medium">{todayLessonStatus}</span>
              </div>
              <p className="text-sm font-bold text-white">{todayLessonTitle}</p>
            </div>

            {/* Floating Card Bottom Visual */}
            <div className="relative z-10 text-center space-y-3 my-auto">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-indigo-500 to-emerald-400 p-0.5 shadow-xl shadow-indigo-500/20 flex items-center justify-center">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-10 h-10 text-indigo-400 animate-spin-slow" />
                </div>
              </div>
              <p className="text-xs text-slate-300 font-medium px-4">
                "{todayLessonQuote}"
              </p>
            </div>

            {/* Bottom Tag */}
            <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10 text-xs text-slate-400">
              <span>Barcha uchun ochiq</span>
              <span className="text-indigo-300 font-semibold flex items-center gap-1">
                Bepul foydalanish <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
