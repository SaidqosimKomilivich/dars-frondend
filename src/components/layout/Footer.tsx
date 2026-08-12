import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Send, Video, Heart, ShieldCheck, Mail, Info, FileText } from 'lucide-react';
import { fetchPublicSettings } from '../../services/api';

const DEFAULT_SOCIALS = {
  telegram: "https://t.me",
  youtube: "https://youtube.com"
};

export const Footer: React.FC = () => {
  const [socials, setSocials] = useState<any>(DEFAULT_SOCIALS);

  useEffect(() => {
    fetchPublicSettings()
      .then((settings) => {
        if (settings.social_links) {
          setSocials(settings.social_links);
        }
      })
      .catch((err) => console.error("Ijtimoiy tarmoq sozlamalarini yuklashda xatolik:", err));
  }, []);

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 mt-20 border-t border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-white font-extrabold text-base block tracking-tight">Psixologik Tarbiya</span>
                <span className="text-xs text-indigo-400 font-medium">Elektron Ta'lim Hubi</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ilmiy va amaliy psixologiya, pedagogik metodlar hamda shaxsiy o'sish bo'yicha bepul va ochiq ta'lim resurslari.
            </p>
          </div>

          {/* Col 2: Platform Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Platforma</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Bosh Sahifa</span>
                </Link>
              </li>
              <li>
                <Link to="/topics" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-indigo-400" />
                  <span>O'quv Mavzulari</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Platforma Haqida</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Bog'lanish</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Social & Community */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Ijtimoiy Tarmoqlar</h4>
            <div className="space-y-2 text-xs">
              <a
                href={socials.telegram || "https://t.me"}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all border border-white/5"
              >
                <Send className="w-4 h-4 text-sky-400" />
                <span>Telegram Kanal</span>
              </a>
              <a
                href={socials.youtube || "https://youtube.com"}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all border border-white/5"
              >
                <Video className="w-4 h-4 text-red-500" />
                <span>YouTube Darslar</span>
              </a>
            </div>
          </div>

          {/* Col 4: Admin & Version */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Tizim</h4>
            <div className="space-y-2 text-xs">
              <Link
                to="/admin/login"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600 hover:text-white transition-all border border-indigo-500/30 font-semibold"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Boshqaruvi</span>
              </Link>
              <div className="pt-2 text-[11px] text-slate-500">
                Talqini: v1.4.0 (Production Stable)
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Psixologik Tarbiya Hub. Barcha huquqlar himoyalangan.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Yaratilgan</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline mx-0.5" />
            <span>Ta'lim va Ma'rifat uchun</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
