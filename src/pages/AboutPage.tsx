import { FC } from 'react';
import { BookOpen, Shield, GraduationCap, Users, HeartHandshake, Award } from 'lucide-react';

export const AboutPage: FC = () => {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-teal-900 via-slate-850 to-emerald-950 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-950 p-8 sm:p-12 border border-slate-700/60 shadow-2xl">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" /> Fan Haqida Ma'lumot
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            "Psixologik Tarbiya" Elektron Ta'lim Platformasi
          </h1>
          <p className="text-slate-200 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            Ushbu platforma bo'lajak mutaxassislar va keng jamoatchilik uchun psixologik madaniyat, shaxs kamoloti va emotsional intellektni rivojlantirishga qaratilgan zamonaviy elektron darslikdir.
          </p>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-emerald-500/40 transition-all shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Ilmiy va Metodik Asos</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Barcha materiallar davlat ta'lim standartlari va zamonaviy psixologiya fanining ilg'or tadqiqotlari asosida tayyorlangan.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-emerald-500/40 transition-all shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center font-bold text-xl">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Public Bepul Kirish</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Talabalar va qiziquvchilar uchun ro'yxatdan o'tmasdan barcha ma'ruzalar, rasmlar, video va PDF fayllardan erkin foydalanish imkoniyati.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3 hover:border-emerald-500/40 transition-all shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xl">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Yuqori Xavfsizlik</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Rust va PostgreSQL backend infratuzilmasi materiallarning tezkor va xavfsiz yuklanishini ta'minlaydi.
          </p>
        </div>
      </div>

      {/* Course Objectives */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-6 shadow-xl">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
          <HeartHandshake className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <span>Fanning Asosiy Maqsad va Vazifalari</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-700 dark:text-slate-300 text-sm">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 flex items-start gap-3">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>Talabalarda psixologik va emotsional barqarorlikni shakllantirish.</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 flex items-start gap-3">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>Nizo va krizis holatlarini ijobiy hal etish ko'nikmalarini rivojlantirish.</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 flex items-start gap-3">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>Shaxslararo muloqot va ijtimoiylashuv qobiliyatini oshirish.</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800/80 flex items-start gap-3">
            <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>O'z-o'zini anglash, baholash va shaxsiy o'sish motivatsiyasini mustahkamlash.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
