import React from 'react';
import { BookOpen, Video, HelpCircle, FileText, Library, Award, Users, HeartHandshake, Settings, GraduationCap } from 'lucide-react';

const iconMap: Record<string, any> = {
  BookOpen,
  Video,
  HelpCircle,
  FileText,
  Library,
  Award,
  Users,
  HeartHandshake,
  Settings,
  GraduationCap
};

const getIconComponent = (iconName: string) => {
  return iconMap[iconName] || BookOpen;
};

interface PlatformStatsProps {
  stats?: any[];
}

export const PlatformStats: React.FC<PlatformStatsProps> = ({ stats }) => {
  const defaultStats = [
    { label: "O'quv Fanlari", value: "12+", icon: "Library", color: "text-indigo-500 bg-indigo-500/10" },
    { label: "Amaliy Mavzular", value: "150+", icon: "BookOpen", color: "text-emerald-500 bg-emerald-500/10" },
    { label: "Video Darslar", value: "45+", icon: "Video", color: "text-red-500 bg-red-500/10" },
    { label: "Interaktiv Testlar", value: "30+", icon: "HelpCircle", color: "text-amber-500 bg-amber-500/10" },
    { label: "Ilmiy Maqolalar", value: "80+", icon: "FileText", color: "text-blue-500 bg-blue-500/10" },
    { label: "PDF Metodika", value: "25+", icon: "Award", color: "text-purple-500 bg-purple-500/10" },
  ];

  const list = (stats && stats.length > 0) ? stats : defaultStats;

  return (
    <section className="rounded-3xl bg-slate-900 text-white border border-slate-800 p-8 sm:p-10 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Platformaning Ochiq Ta'lim Resurslari
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Barcha o'quv qurollari va uslubiy qo'llanmalar o'quvchilar va mutaxassislar uchun bepul taklif etiladi
          </p>
        </div>

        {/* 6 Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-2">
          {list.map((stat, idx) => {
            const Icon = getIconComponent(stat.icon);
            return (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center space-y-2 hover:bg-white/10 transition-all group"
              >
                <div className={`w-10 h-10 mx-auto rounded-xl ${stat.color || 'text-indigo-500 bg-indigo-500/10'} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
