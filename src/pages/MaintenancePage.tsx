import { FC } from 'react';
import { ShieldAlert, RefreshCw, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const MaintenancePage: FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-6 bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto shadow-inner">
          <ShieldAlert className="w-8 h-8 animate-pulse" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black text-white">Profilaktika Ishlari O'tkazilmoqda</h1>
          <p className="text-xs text-slate-400 leading-relaxed">
            Platformada texnik va profilaktika ishlari olib borilayotganligi sababli public sahifalar vaqtincha yopilgan.
            Tez orada platforma qayta ishga tushadi!
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center gap-2 text-xs text-slate-400">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span>Iltimos, birozdan so'ng qayta kirib ko'ring</span>
        </div>

        <div className="pt-4 border-t border-slate-800 flex items-center justify-center gap-3">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Qayta Yuklash</span>
          </button>

          <Link
            to="/admin/login"
            className="text-xs font-semibold text-slate-400 hover:text-white underline"
          >
            Admin Kirish
          </Link>
        </div>
      </div>
    </div>
  );
};
