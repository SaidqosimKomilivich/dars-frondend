import React from 'react';
import { BookOpen, Folder, UploadCloud, Eye, ShieldCheck, Activity, HardDrive } from 'lucide-react';

import { Category, Topic, MediaFile } from '../../types';

interface DashboardOverviewProps {
  topics: Topic[];
  categories: Category[];
  media: MediaFile[];
  onNavigateTab: (tab: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  topics,
  categories,
  media,
  onNavigateTab,
}) => {
  const totalViews = topics.reduce((acc, curr) => acc + (curr.views_count || 0), 0);
  const totalMediaSize = media.reduce((acc, curr) => acc + (curr.file_size || 0), 0);
  const totalMediaMB = (totalMediaSize / (1024 * 1024)).toFixed(2);

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Banner */}
      <div className="p-8 rounded-3xl bg-linear-to-r from-slate-900 via-slate-800 to-emerald-950 border border-slate-700/60 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" /> Security-First Enterprise Panel
          </div>
          <h1 className="text-3xl font-black text-white">Xush Kelibsiz, Admin!</h1>
          <p className="text-sm text-slate-300">
            "Psixologik Tarbiya" ta'lim platformasining barcha o'quv resurslari, foydalanuvchilar va audit jurnallari boshqaruvi.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab('topics')}
            className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Yangi Mavzu Yaratish</span>
          </button>
        </div>
      </div>

      {/* Enterprise Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Topics */}
        <div
          onClick={() => onNavigateTab('topics')}
          className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer space-y-4 shadow-xl group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">O'quv Mavzulari</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-3xl font-black text-white">{topics.length}</span>
            <span className="text-xs text-emerald-400 block mt-1">Chop etilgan ma'ruzalar</span>
          </div>
        </div>

        {/* Card 2: Categories */}
        <div
          onClick={() => onNavigateTab('categories')}
          className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer space-y-4 shadow-xl group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Fanlar</span>
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <Folder className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-3xl font-black text-white">{categories.length}</span>
            <span className="text-xs text-teal-400 block mt-1">O'quv fanlari soni</span>
          </div>
        </div>

        {/* Card 3: Media Files */}
        <div
          onClick={() => onNavigateTab('media')}
          className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer space-y-4 shadow-xl group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Mediateka Resurslari</span>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold group-hover:scale-110 transition-transform">
              <UploadCloud className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-3xl font-black text-white">{media.length}</span>
            <span className="text-xs text-purple-400 block mt-1">Fayllar ({totalMediaMB} MB)</span>
          </div>
        </div>

        {/* Card 4: Total Views */}
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">Umumiy Ko'rishlar</span>
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold">
              <Eye className="w-5 h-5" />
            </div>
          </div>
          <div>
            <span className="text-3xl font-black text-white">{totalViews}</span>
            <span className="text-xs text-indigo-400 block mt-1">Talabalar tashrifi</span>
          </div>
        </div>
      </div>

      {/* System Status & Quick Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span>Tizim Xavfsizligi va Backend Statusi</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-slate-400 block font-semibold">Backend Infratuzilma</span>
              <span className="text-emerald-400 font-bold text-sm block">Rust (Actix-Web 4.9)</span>
              <span className="text-slate-500 block">Argon2id + JWT Security Enabled</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1">
              <span className="text-slate-400 block font-semibold">Ma'lumotlar Bazasi</span>
              <span className="text-teal-400 font-bold text-sm block">PostgreSQL 16 + SQLx</span>
              <span className="text-slate-500 block">Connection Pool & Audit Log Active</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl flex flex-col justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-purple-400" />
            <span>Storage Resurslari</span>
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Ishlatilgan Xotira</span>
              <span className="font-mono font-bold text-purple-400">{totalMediaMB} MB</span>
            </div>
            <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
              <div className="bg-gradient-to-r from-purple-500 to-emerald-400 h-full w-[15%]" />
            </div>
            <span className="text-[10px] text-slate-500 block">Faqat metadata DB ichida saqlanadi</span>
          </div>

          <button
            onClick={() => onNavigateTab('media')}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
          >
            Google Drive Mediatekaga o'tish
          </button>
        </div>
      </div>
    </div>
  );
};
