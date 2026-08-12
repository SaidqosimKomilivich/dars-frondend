import { FC, useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { fetchPublicSettings } from '../services/api';

const DEFAULT_ABOUT = {
  title: "\"Psixologik Tarbiya\" Elektron Ta'lim Platformasi",
  description: "Ushbu platforma bo'lajak mutaxassislar va keng jamoatchilik uchun psixologik madaniyat, shaxs kamoloti va emotsional intellektni rivojlantirishga qaratilgan zamonaviy elektron darslikdir.",
  features: [
    {
      title: "Ilmiy va Metodik Asos",
      description: "Barcha materiallar davlat ta'lim standartlari va zamonaviy psixologiya fanining ilg'or tadqiqotlari asosida tayyorlangan.",
      icon: "GraduationCap"
    },
    {
      title: "Public Bepul Kirish",
      description: "Talabalar va qiziquvchilar uchun ro'yxatdan o'tmasdan barcha ma'ruzalar, rasmlar, video va PDF fayllardan erkin foydalanish imkoniyati.",
      icon: "Users"
    },
    {
      title: "Yuqori Xavfsizlik",
      description: "Rust va PostgreSQL backend infratuzilmasi materiallarning tezkor va xavfsiz yuklanishini ta'minlaydi.",
      icon: "Shield"
    }
  ],
  objectives: [
    "Talabalarda psixologik va emotsional barqarorlikni shakllantirish.",
    "Nizo va krizis holatlarini ijobiy hal etish ko'nikmalarini rivojlantirish.",
    "Shaxslararo muloqot va ijtimoiylashuv qobiliyatini oshirish.",
    "O'z-o'zini anglash, baholash va shaxsiy o'sish motivatsiyasini mustahkamlash."
  ]
};

export const AboutPage: FC = () => {
  const [content, setContent] = useState<any>(DEFAULT_ABOUT);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPublicSettings()
      .then((settings) => {
        if (settings.about_page) {
          setContent(settings.about_page);
        }
      })
      .catch((err) => console.error("Biz haqimizda ma'lumotlarini yuklashda xatolik:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-emerald-500"></div>
      </div>
    );
  }

  // Helper to render Lucide icon dynamically
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="w-6 h-6" />;
    }
    return <Icons.BookOpen className="w-6 h-6" />;
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-teal-900 via-slate-850 to-emerald-950 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-950 p-8 sm:p-12 border border-slate-700/60 shadow-2xl">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Icons.BookOpen className="w-4 h-4" /> Fan Haqida Ma'lumot
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {content.title}
          </h1>
          <p className="text-slate-200 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            {content.description}
          </p>
        </div>
      </div>

      {/* Feature Cards Grid */}
      {content.features && content.features.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {content.features.map((feature: any, idx: number) => (
            <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-emerald-500/40 transition-all shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xl">
                {renderIcon(feature.icon)}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{feature.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Course Objectives */}
      {content.objectives && content.objectives.length > 0 && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
            <Icons.HeartHandshake className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            <span>Fanning Asosiy Maqsad va Vazifalari</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700 dark:text-slate-300 text-sm">
            {content.objectives.map((obj: string, idx: number) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 flex items-start gap-3">
                <Icons.Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{obj}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
