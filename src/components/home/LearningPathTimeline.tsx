import React from 'react';
import { Flag, BookOpen, Layers, Video, HelpCircle, CheckCircle2, ArrowRight, Award, FileText, Library, HeartHandshake, Settings, GraduationCap } from 'lucide-react';

const iconMap: Record<string, any> = {
  Flag,
  BookOpen,
  Layers,
  Video,
  HelpCircle,
  CheckCircle2,
  Award,
  FileText,
  Library,
  HeartHandshake,
  Settings,
  GraduationCap
};

const getIconComponent = (iconName: string) => {
  return iconMap[iconName] || BookOpen;
};

interface LearningPathTimelineProps {
  steps?: any[];
}

export const LearningPathTimeline: React.FC<LearningPathTimelineProps> = ({ steps }) => {
  const defaultSteps = [
    {
      num: '01',
      title: "Tanishuv va Boshlash",
      description: "Platformaning umumiy tuzilishi, psixologiya va pedagogika asoslari bilan tanishish.",
      icon: "Flag",
      status: "Boshlang'ich",
      color: "border-blue-500 text-blue-500 bg-blue-500/10",
    },
    {
      num: '02',
      title: "Nazariy Tushunchalar",
      description: "Fan kategoriyalari bo'yicha ma'ruza va elektron kitoblar materiallarini o'rganish.",
      icon: "BookOpen",
      status: "Nazariya",
      color: "border-indigo-500 text-indigo-500 bg-indigo-500/10",
    },
    {
      num: '03',
      title: "Amaliy Mavzular",
      description: "Hayotiy misollar (Case studies), psixologik mashqlar va tavsiyalar bilan ishlash.",
      icon: "Layers",
      status: "Amaliyot",
      color: "border-emerald-500 text-emerald-500 bg-emerald-500/10",
    },
    {
      num: '04',
      title: "Video Darslar",
      description: "Ekspertlar va psixologlarning video ko'rsatmalari orqali bilimlarni mustahkamlash.",
      icon: "Video",
      status: "Vizual",
      color: "border-red-500 text-red-500 bg-red-500/10",
    },
    {
      num: '05',
      title: "Test Sinovlari",
      description: "Interaktiv savollar va topshiriqlar orqali o'zlashtirish darajasini tekshirish.",
      icon: "HelpCircle",
      status: "Imtihon",
      color: "border-amber-500 text-amber-500 bg-amber-500/10",
    },
    {
      num: '06',
      title: "Yakunlash va Xulosa",
      description: "Natijalarni tahlil qilish hamda amaliyotda qo'llashga tayyorlik darajasiga erishish.",
      icon: "CheckCircle2",
      status: "Yakuniy",
      color: "border-purple-500 text-purple-500 bg-purple-500/10",
    },
  ];

  const list = (steps && steps.length > 0) ? steps : defaultSteps;

  return (
    <section className="space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:indigo-900/50 px-3 py-1 rounded-full">
          Ta'lim Roadmap
        </span>
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          O'rganish Bosqichlari (Learning Path)
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Noldan boshlab professional darajagacha bo'lgan ketma-ketlik
        </p>
      </div>

      {/* Grid of steps: 3 cols Desktop, 2 Tablet, 1 Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {list.map((step, idx) => {
          const Icon = getIconComponent(step.icon);
          return (
            <div
              key={idx}
              className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 space-y-4 hover:border-indigo-500/50 hover:shadow-xl transition-all duration-300 group"
            >
              {/* Header Number & Icon */}
              <div className="flex items-center justify-between">
                <span className="text-3xl font-black text-slate-200 dark:text-slate-800 group-hover:text-indigo-500/30 transition-colors">
                  {step.num}
                </span>

                <div className={`p-3 rounded-2xl border ${step.color || 'border-indigo-500 text-indigo-500 bg-indigo-500/10'} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              {/* Title & Desc */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Step indicator footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400 font-medium">
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2.5 py-0.5 rounded-md text-[11px]">
                  {step.status}
                </span>
                {idx < list.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
