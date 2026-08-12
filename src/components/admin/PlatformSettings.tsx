import { useState, useEffect, FC, FormEvent } from 'react';
import { Settings, Shield, Save, CheckCircle2, Lock, User, KeyRound, AlertCircle, BookOpen, Mail, Phone, MapPin, Clock, Share2 } from 'lucide-react';
import { fetchAdminSettings, updateSettings, updateCredentials } from '../../services/api';
import { useAuthStore } from '../../store/authStore';

export const PlatformSettings: FC = () => {
  const { user, setAuth, token } = useAuthStore();

  const [activeTab, setActiveTab] = useState<'general' | 'about' | 'contact'>('general');

  // Asosiy Ma'lumotlar States
  const [siteTitle, setSiteTitle] = useState("Psixologik Tarbiya Platformasi");
  const [maintenance, setMaintenance] = useState(false);

  // Xavfsizlik & Credentials States
  const [username, setUsername] = useState(user?.username || 'admin');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Biz Haqimizda Sahifasi States
  const [aboutTitle, setAboutTitle] = useState("");
  const [aboutDesc, setAboutDesc] = useState("");
  const [aboutFeatures, setAboutFeatures] = useState<Array<{ title: string; description: string; icon: string }>>([]);
  const [aboutObjectives, setAboutObjectives] = useState<string[]>([]);

  // Aloqa Sahifasi States
  const [contactAddress, setContactAddress] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactWorkHours, setContactWorkHours] = useState("");

  // Ijtimoiy Tarmoqlar States
  const [telegramUrl, setTelegramUrl] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");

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
        if (data.about_page) {
          setAboutTitle(data.about_page.title || "");
          setAboutDesc(data.about_page.description || "");
          setAboutFeatures(data.about_page.features || []);
          setAboutObjectives(data.about_page.objectives || []);
        }
        if (data.contact_page) {
          setContactAddress(data.contact_page.address || "");
          setContactEmail(data.contact_page.email || "");
          setContactPhone(data.contact_page.phone || "");
          setContactWorkHours(data.contact_page.work_hours || "");
        }
        if (data.social_links) {
          setTelegramUrl(data.social_links.telegram || "");
          setYoutubeUrl(data.social_links.youtube || "");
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

    // Validate passwords if user wants to change password in general tab
    if (activeTab === 'general' && (newPassword || confirmPassword)) {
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

      // Save settings payload containing all components
      await updateSettings({
        site_name: siteTitle.trim(),
        maintenance_mode: maintenance,
        about_page: {
          title: aboutTitle.trim(),
          description: aboutDesc.trim(),
          features: aboutFeatures.map(f => ({
            title: f.title.trim(),
            description: f.description.trim(),
            icon: f.icon
          })),
          objectives: aboutObjectives.map(o => o.trim()).filter(Boolean),
        },
        contact_page: {
          address: contactAddress.trim(),
          email: contactEmail.trim(),
          phone: contactPhone.trim(),
          work_hours: contactWorkHours.trim(),
        },
        social_links: {
          telegram: telegramUrl.trim(),
          youtube: youtubeUrl.trim(),
        }
      });

      // Update password/credentials only in general tab
      if (activeTab === 'general') {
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

          if (user && token) {
            setAuth(token, { ...user, username: res.username || username.trim() });
          }

          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
        }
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
            Platforma sozlamalarini boshqarish va sahifalarni dinamik tahrirlash
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6">
        <button
          type="button"
          onClick={() => setActiveTab('general')}
          className={`pb-3 text-xs font-bold transition-all relative ${
            activeTab === 'general'
              ? 'text-emerald-500 dark:text-emerald-400'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          Asosiy Sozlamalar
          {activeTab === 'general' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 dark:bg-emerald-400 rounded-full" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('about')}
          className={`pb-3 text-xs font-bold transition-all relative ${
            activeTab === 'about'
              ? 'text-emerald-500 dark:text-emerald-400'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          "Biz Haqimizda" Sahifasi
          {activeTab === 'about' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 dark:bg-emerald-400 rounded-full" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('contact')}
          className={`pb-3 text-xs font-bold transition-all relative ${
            activeTab === 'contact'
              ? 'text-emerald-500 dark:text-emerald-400'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          "Aloqa" Sahifasi
          {activeTab === 'contact' && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500 dark:bg-emerald-400 rounded-full" />
          )}
        </button>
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
        {/* TAB 1: GENERAL SETTINGS */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            {/* Section 1: Asosiy Ma'lumotlar */}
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

            {/* Section 2: Xavfsizlik */}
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
          </div>
        )}

        {/* TAB 2: ABOUT PAGE EDITOR */}
        {activeTab === 'about' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 transition-colors duration-300">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>Biz Haqimizda Sahifasi Tahriri</span>
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Sahifa Sarlavhasi (Title)
                </label>
                <input
                  type="text"
                  required
                  value={aboutTitle}
                  onChange={(e) => setAboutTitle(e.target.value)}
                  placeholder="Sahifa sarlavhasi..."
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Sahifa Tavsifi (Description)
                </label>
                <textarea
                  required
                  rows={4}
                  value={aboutDesc}
                  onChange={(e) => setAboutDesc(e.target.value)}
                  placeholder="Platforma haqida batafsilroq ma'lumot kiriting..."
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Features List */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Afzallik kartalari (Features)</h4>
                  <button
                    type="button"
                    onClick={() => setAboutFeatures([...aboutFeatures, { title: "", description: "", icon: "BookOpen" }])}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-500/10 transition-all"
                  >
                    + Karta Qo'shish
                  </button>
                </div>

                <div className="space-y-4">
                  {aboutFeatures.map((feat, index) => (
                    <div key={index} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 relative bg-slate-50/50 dark:bg-slate-950/40">
                      <button
                        type="button"
                        onClick={() => setAboutFeatures(aboutFeatures.filter((_, i) => i !== index))}
                        className="absolute top-4 right-4 text-xs text-red-500 font-bold hover:underline"
                      >
                        O'chirish
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                            Karta Sarlavhasi
                          </label>
                          <input
                            type="text"
                            required
                            value={feat.title}
                            onChange={(e) => {
                              const updated = [...aboutFeatures];
                              updated[index] = { ...feat, title: e.target.value };
                              setAboutFeatures(updated);
                            }}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                            Ikonka (Lucide Icon)
                          </label>
                          <select
                            value={feat.icon}
                            onChange={(e) => {
                              const updated = [...aboutFeatures];
                              updated[index] = { ...feat, icon: e.target.value };
                              setAboutFeatures(updated);
                            }}
                            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                          >
                            <option value="GraduationCap">GraduationCap (O'qish/Bitirish)</option>
                            <option value="Users">Users (Guruh/Foydalanuvchilar)</option>
                            <option value="Shield">Shield (Xavfsizlik)</option>
                            <option value="BookOpen">BookOpen (Kitob)</option>
                            <option value="HeartHandshake">HeartHandshake (Hamkorlik/Yordam)</option>
                            <option value="Award">Award (Mukofot/Yutuq)</option>
                            <option value="Settings">Settings (Sozlamalar)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                          Karta Tavsifi
                        </label>
                        <textarea
                          required
                          rows={2}
                          value={feat.description}
                          onChange={(e) => {
                            const updated = [...aboutFeatures];
                            updated[index] = { ...feat, description: e.target.value };
                            setAboutFeatures(updated);
                          }}
                          className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Objectives List */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Asosiy maqsad va vazifalar (Objectives)</h4>
                  <button
                    type="button"
                    onClick={() => setAboutObjectives([...aboutObjectives, ""])}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-500/10 transition-all"
                  >
                    + Maqsad Qo'shish
                  </button>
                </div>

                <div className="space-y-3">
                  {aboutObjectives.map((obj, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        required
                        value={obj}
                        onChange={(e) => {
                          const updated = [...aboutObjectives];
                          updated[index] = e.target.value;
                          setAboutObjectives(updated);
                        }}
                        className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        placeholder="Yangi maqsad yoki vazifa yozing..."
                      />
                      <button
                        type="button"
                        onClick={() => setAboutObjectives(aboutObjectives.filter((_, i) => i !== index))}
                        className="px-3 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-bold transition-all shrink-0"
                      >
                        O'chirish
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONTACT PAGE EDITOR */}
        {activeTab === 'contact' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 transition-colors duration-300">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>Aloqa Sahifasi Tahriri</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Manzil
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={contactAddress}
                      onChange={(e) => setContactAddress(e.target.value)}
                      placeholder="Toshkent shahri, Universitet ko'chasi 4-uy, Psixologiya kafedrasi"
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Elektron Pochta (Email)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="psixologiya.darslik@edu.uz"
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Telefon Raqami
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+998 (71) 200-00-00"
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Ish Vaqti
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={contactWorkHours}
                      onChange={(e) => setContactWorkHours(e.target.value)}
                      placeholder="Dushanba — Shanba, 09:00 dan 18:00 gacha"
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Ijtimoiy Tarmoqlar */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Share2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>Ijtimoiy Tarmoqlar Havolalari</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Telegram Kanal Havolasi
                  </label>
                  <input
                    type="url"
                    value={telegramUrl}
                    onChange={(e) => setTelegramUrl(e.target.value)}
                    placeholder="https://t.me/..."
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    YouTube Darslar Havolasi
                  </label>
                  <input
                    type="url"
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    placeholder="https://youtube.com/..."
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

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
