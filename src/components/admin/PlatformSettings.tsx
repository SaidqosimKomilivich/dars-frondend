import { useState, useEffect, FC, FormEvent } from 'react';
import { Settings, Shield, Save, CheckCircle2, Lock, User, KeyRound, AlertCircle } from 'lucide-react';
import { fetchAdminSettings, updateSettings, updateCredentials } from '../../services/api';
import { useAuthStore } from '../../store/authStore';

export const PlatformSettings: FC = () => {
  const { user, setAuth, token } = useAuthStore();

  // Asosiy Ma'lumotlar States
  const [siteTitle, setSiteTitle] = useState("Psixologik Tarbiya Platformasi");
  const [maintenance, setMaintenance] = useState(false);

  // Xavfsizlik & Credentials States
  const [username, setUsername] = useState(user?.username || 'admin');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // UI Status States
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Load existing settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        setFetching(true);
        const data = await fetchAdminSettings();
        if (data.site_name) {
          setSiteTitle(data.site_name);
        }
        if (data.maintenance_mode !== undefined) {
          setMaintenance(Boolean(data.maintenance_mode));
        }
      } catch (err) {
        console.error("Sozlamalarni yuklashda xatolik:", err);
      } finally {
        setFetching(false);
      }
    };
    loadSettings();
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    // Validate passwords if user wants to change password
    if (newPassword || confirmPassword) {
      if (!currentPassword) {
        setErrorMsg("Parolni o'zgartirish uchun joriy parolingizni kiriting!");
        return;
      }
      if (newPassword !== confirmPassword) {
        setErrorMsg("Yangi parol va tasdiqlash paroli mos kelmadi!");
        return;
      }
      if (newPassword.length < 6) {
        setErrorMsg("Yangi parol kamida 6 ta belgidan iborat bo'lishi kerak!");
        return;
      }
    }

    try {
      setLoading(true);

      // 1. Asosiy Sozlamalarni Saqlash (Platforma nomi va Maintenance Mode)
      await updateSettings({
        site_name: siteTitle.trim(),
        maintenance_mode: maintenance,
      });

      // 2. Agar login yoki parol o'zgartirish kiritilgan bo'lsa
      const usernameChanged = username.trim() !== user?.username;
      const passwordChanged = Boolean(newPassword.trim());

      if (usernameChanged || passwordChanged) {
        if (!currentPassword) {
          setErrorMsg("Login yoki parolni o'zgartirish uchun joriy parolingizni kiritishingiz shart!");
          setLoading(false);
          return;
        }

        const res = await updateCredentials({
          current_password: currentPassword,
          new_username: usernameChanged ? username.trim() : undefined,
          new_password: passwordChanged ? newPassword.trim() : undefined,
        });

        // Update local auth state if username changed
        if (user && token) {
          setAuth(token, { ...user, username: res.username || username.trim() });
        }

        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }

      setSuccessMsg("Barcha sozlamalar muvaffaqiyatli saqlandi!");
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || "Sozlamalarni saqlashda xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="p-8 text-center text-slate-400 text-xs font-semibold">
        Sozlamalar yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-center justify-between transition-colors duration-300">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <Settings className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
            <span>Platforma Sozlamalari</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Platforma nomi, profilaktika rejimi hamda administrator kirish ma'lumotlarini boshqarish
          </p>
        </div>
      </div>

      {/* Status Alerts */}
      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-400 text-xs font-semibold flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Asosiy Ma'lumotlar (General Settings) */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Asosiy Ma'lumotlar</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                Platforma Nomi (Site Title)
              </label>
              <input
                type="text"
                required
                value={siteTitle}
                onChange={(e) => setSiteTitle(e.target.value)}
                placeholder="Psixologik Tarbiya - Elektron Ta'lim Platformasi"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="pr-4">
                <span className="text-xs font-bold text-slate-900 dark:text-white block">
                  Profilaktika Rejimi (Maintenance Mode)
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tizimda profilaktika yoki yangilanish o'tkazilayotganda public foydalanuvchilar uchun sahifani vaqtincha yopish
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMaintenance(!maintenance)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  maintenance
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {maintenance ? 'YOQILGAN (Active)' : 'O\'CHIRILGAN'}
              </button>
            </div>
          </div>
        </div>

        {/* Section 2: Xavfsizlik & Admin Kirish Ma'lumotlari (Security & Account Credentials) */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Admin Kirish Ma'lumotlarini O'zgartirish</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Foydalanuvchi Nomi (Username)
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Joriy Parol (O'zgartirishni tasdiqlash uchun)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Yangi Parol (Agar o'zgartirmoqchi bo'lsangiz)
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Yangi parol (kamida 6 belgi)"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Yangi Parolni Tasdiqlash
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Yangi parolni qayta kiriting"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? "Saqlanmoqda..." : "Sozlamalarni Saqlash"}</span>
        </button>
      </form>
    </div>
  );
};
