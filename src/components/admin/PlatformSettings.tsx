import { useState, useEffect, FC, FormEvent } from 'react';
import { Settings, Shield, Save, CheckCircle2, Lock, User, KeyRound, AlertCircle, BookOpen, Mail, Phone, MapPin, Clock, Share2, Play, Library } from 'lucide-react';
import { fetchAdminSettings, updateSettings, updateCredentials } from '../../services/api';
import { useAuthStore } from '../../store/authStore';

export const PlatformSettings: FC = () => {
  const { user, setAuth, token } = useAuthStore();

  const [activeTab, setActiveTab] = useState<'general' | 'about' | 'contact' | 'home'>('general');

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

  // Bosh Sahifa States
  const [heroBadge, setHeroBadge] = useState("");
  const [heroTitle, setHeroTitle] = useState("");
  const [heroDescription, setHeroDescription] = useState("");
  const [heroStats, setHeroStats] = useState<Array<{ label: string; value: string; icon: string }>>([]);
  const [todayLessonTag, setTodayLessonTag] = useState("");
  const [todayLessonStatus, setTodayLessonStatus] = useState("");
  const [todayLessonTitle, setTodayLessonTitle] = useState("");
  const [todayLessonQuote, setTodayLessonQuote] = useState("");

  const [homeVideos, setHomeVideos] = useState<any[]>([]);
  const [homeQuizzes, setHomeQuizzes] = useState<any[]>([]);
  const [homeQuotes, setHomeQuotes] = useState<any[]>([]);
  const [homeLatestTimeline, setHomeLatestTimeline] = useState<any[]>([]);
  const [homeRoadmap, setHomeRoadmap] = useState<any[]>([]);
  const [homeStatsList, setHomeStatsList] = useState<any[]>([]);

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
        // Home Page settings
        if (data.home_hero) {
          setHeroBadge(data.home_hero.badge || "");
          setHeroTitle(data.home_hero.title || "");
          setHeroDescription(data.home_hero.description || "");
          setHeroStats(data.home_hero.stats || []);
          setTodayLessonTag(data.home_hero.today_lesson_tag || "");
          setTodayLessonStatus(data.home_hero.today_lesson_status || "");
          setTodayLessonTitle(data.home_hero.today_lesson_title || "");
          setTodayLessonQuote(data.home_hero.today_lesson_quote || "");
        }
        if (data.home_videos) {
          setHomeVideos(data.home_videos);
        }
        if (data.home_quizzes) {
          setHomeQuizzes(data.home_quizzes);
        }
        if (data.home_quotes) {
          setHomeQuotes(data.home_quotes);
        }
        if (data.home_latest_timeline) {
          setHomeLatestTimeline(data.home_latest_timeline);
        }
        if (data.home_roadmap) {
          setHomeRoadmap(data.home_roadmap);
        }
        if (data.home_stats) {
          setHomeStatsList(data.home_stats);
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
        },
        home_hero: heroTitle ? {
          badge: heroBadge.trim(),
          title: heroTitle.trim(),
          description: heroDescription.trim(),
          stats: heroStats.map(hs => ({
            label: hs.label.trim(),
            value: hs.value.trim(),
            icon: hs.icon
          })),
          today_lesson_tag: todayLessonTag.trim(),
          today_lesson_status: todayLessonStatus.trim(),
          today_lesson_title: todayLessonTitle.trim(),
          today_lesson_quote: todayLessonQuote.trim(),
        } : undefined,
        home_videos: homeVideos.length > 0 ? homeVideos.map(hv => ({
          id: hv.id || `v-${Date.now()}-${Math.random()}`,
          title: hv.title.trim(),
          category: hv.category.trim(),
          duration: hv.duration.trim(),
          views: Number(hv.views) || 0,
          author: hv.author.trim(),
          youtubeId: hv.youtubeId ? hv.youtubeId.trim() : undefined,
          bgGradient: hv.bgGradient ? hv.bgGradient.trim() : "from-indigo-950 via-slate-900 to-emerald-950"
        })) : undefined,
        home_quizzes: homeQuizzes.length > 0 ? homeQuizzes.map(hq => ({
          id: hq.id || `q-${Date.now()}-${Math.random()}`,
          title: hq.title.trim(),
          category: hq.category.trim(),
          questions_count: Number(hq.questions_count) || 0,
          time_minutes: Number(hq.time_minutes) || 0,
          difficulty: hq.difficulty
        })) : undefined,
        home_quotes: homeQuotes.length > 0 ? homeQuotes.map(hq => ({
          text: hq.text.trim(),
          author: hq.author.trim(),
          role: hq.role.trim()
        })) : undefined,
        home_latest_timeline: homeLatestTimeline.length > 0 ? homeLatestTimeline.map(hl => ({
          id: hl.id || `timeline-${Date.now()}-${Math.random()}`,
          title: hl.title.trim(),
          type: hl.type,
          category: hl.category.trim(),
          date: hl.date.trim(),
          link: hl.link ? hl.link.trim() : "/topics"
        })) : undefined,
        home_roadmap: homeRoadmap.length > 0 ? homeRoadmap.map(hr => ({
          num: hr.num.trim(),
          title: hr.title.trim(),
          description: hr.description.trim(),
          status: hr.status.trim(),
          icon: hr.icon || "BookOpen",
          color: hr.color ? hr.color.trim() : "border-indigo-500 text-indigo-500 bg-indigo-500/10"
        })) : undefined,
        home_stats: homeStatsList.length > 0 ? homeStatsList.map(hs => ({
          label: hs.label.trim(),
          value: hs.value.trim(),
          icon: hs.icon,
          color: hs.color ? hs.color.trim() : "text-indigo-500 bg-indigo-500/10"
        })) : undefined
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
          onClick={() => setActiveTab('home')}
          className={`pb-3 text-xs font-bold transition-all relative ${
            activeTab === 'home'
              ? 'text-emerald-500 dark:text-emerald-400'
              : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
          }`}
        >
          Bosh Sahifa
          {activeTab === 'home' && (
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

        {/* TAB 2: HOME PAGE EDITOR */}
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Section 1: Hero Banner */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>Hero Banner Sozlamalari</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Hero Badge (Yuqori nishon)
                  </label>
                  <input
                    type="text"
                    required
                    value={heroBadge}
                    onChange={(e) => setHeroBadge(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Sarlavha (Main Title)
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                    Tavsif (Description)
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={heroDescription}
                    onChange={(e) => setHeroDescription(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Kun Darsligi Card */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-4">
                <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Kun Darsligi Kartasi</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                      Karta Nishoni
                    </label>
                    <input
                      type="text"
                      required
                      value={todayLessonTag}
                      onChange={(e) => setTodayLessonTag(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                      Karta Statusi
                    </label>
                    <input
                      type="text"
                      required
                      value={todayLessonStatus}
                      onChange={(e) => setTodayLessonStatus(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                      Darslik Nomi
                    </label>
                    <input
                      type="text"
                      required
                      value={todayLessonTitle}
                      onChange={(e) => setTodayLessonTitle(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                      Darslik Iqtibosi (Tavsifi)
                    </label>
                    <input
                      type="text"
                      required
                      value={todayLessonQuote}
                      onChange={(e) => setTodayLessonQuote(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Hero Stats */}
              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-4">
                <h4 className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Hero Kichik Statistikalar (3 ta)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {heroStats.map((item, index) => (
                    <div key={index} className="p-3 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2">
                      <input
                        type="text"
                        placeholder="Label"
                        value={item.label}
                        onChange={(e) => {
                          const updated = [...heroStats];
                          updated[index].label = e.target.value;
                          setHeroStats(updated);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Value"
                        value={item.value}
                        onChange={(e) => {
                          const updated = [...heroStats];
                          updated[index].value = e.target.value;
                          setHeroStats(updated);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs"
                      />
                      <select
                        value={item.icon}
                        onChange={(e) => {
                          const updated = [...heroStats];
                          updated[index].icon = e.target.value;
                          setHeroStats(updated);
                        }}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                      >
                        <option value="BookOpen">BookOpen</option>
                        <option value="Users">Users</option>
                        <option value="Award">Award</option>
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 2: Video Lessons */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Play className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Video Darslar Ro'yxati</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setHomeVideos([...homeVideos, { id: `v-${Date.now()}`, title: "", category: "Amaliy Psixologiya", duration: "10:00", views: 0, author: "", bgGradient: "from-purple-900 via-indigo-900 to-slate-900" }])}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  + Video Qo'shish
                </button>
              </div>

              <div className="space-y-4">
                {homeVideos.map((video, index) => (
                  <div key={index} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
                    <button
                      type="button"
                      onClick={() => setHomeVideos(homeVideos.filter((_, i) => i !== index))}
                      className="absolute top-4 right-4 text-xs text-red-500 font-bold hover:underline font-mono"
                    >
                      O'chirish
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Sarlavha</label>
                        <input
                          type="text"
                          required
                          value={video.title}
                          onChange={(e) => {
                            const updated = [...homeVideos];
                            updated[index].title = e.target.value;
                            setHomeVideos(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Kategoriya</label>
                        <input
                          type="text"
                          required
                          value={video.category}
                          onChange={(e) => {
                            const updated = [...homeVideos];
                            updated[index].category = e.target.value;
                            setHomeVideos(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Davomiyligi (masalan: 12:45)</label>
                        <input
                          type="text"
                          required
                          value={video.duration}
                          onChange={(e) => {
                            const updated = [...homeVideos];
                            updated[index].duration = e.target.value;
                            setHomeVideos(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Ko'rishlar soni</label>
                        <input
                          type="number"
                          required
                          value={video.views}
                          onChange={(e) => {
                            const updated = [...homeVideos];
                            updated[index].views = Number(e.target.value);
                            setHomeVideos(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Muallif</label>
                        <input
                          type="text"
                          required
                          value={video.author}
                          onChange={(e) => {
                            const updated = [...homeVideos];
                            updated[index].author = e.target.value;
                            setHomeVideos(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">YouTube Video ID (Ixtiyoriy)</label>
                        <input
                          type="text"
                          value={video.youtubeId || ""}
                          placeholder="masalan: dQw4w9WgXcQ"
                          onChange={(e) => {
                            const updated = [...homeVideos];
                            updated[index].youtubeId = e.target.value;
                            setHomeVideos(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Orqa Fon Gradienti</label>
                        <input
                          type="text"
                          value={video.bgGradient || ""}
                          placeholder="from-purple-900 via-indigo-900 to-slate-900"
                          onChange={(e) => {
                            const updated = [...homeVideos];
                            updated[index].bgGradient = e.target.value;
                            setHomeVideos(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Interactive Tests */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Testlar Ro'yxati</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setHomeQuizzes([...homeQuizzes, { id: `q-${Date.now()}`, title: "", category: "Psixologiya", questions_count: 10, time_minutes: 10, difficulty: "Boshlang'ich" }])}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  + Test Qo'shish
                </button>
              </div>

              <div className="space-y-4">
                {homeQuizzes.map((quiz, index) => (
                  <div key={index} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
                    <button
                      type="button"
                      onClick={() => setHomeQuizzes(homeQuizzes.filter((_, i) => i !== index))}
                      className="absolute top-4 right-4 text-xs text-red-500 font-bold hover:underline font-mono"
                    >
                      O'chirish
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Sarlavha</label>
                        <input
                          type="text"
                          required
                          value={quiz.title}
                          onChange={(e) => {
                            const updated = [...homeQuizzes];
                            updated[index].title = e.target.value;
                            setHomeQuizzes(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Kategoriya</label>
                        <input
                          type="text"
                          required
                          value={quiz.category}
                          onChange={(e) => {
                            const updated = [...homeQuizzes];
                            updated[index].category = e.target.value;
                            setHomeQuizzes(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Savollar soni</label>
                        <input
                          type="number"
                          required
                          value={quiz.questions_count}
                          onChange={(e) => {
                            const updated = [...homeQuizzes];
                            updated[index].questions_count = Number(e.target.value);
                            setHomeQuizzes(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Vaqt (Daqiqalar)</label>
                        <input
                          type="number"
                          required
                          value={quiz.time_minutes}
                          onChange={(e) => {
                            const updated = [...homeQuizzes];
                            updated[index].time_minutes = Number(e.target.value);
                            setHomeQuizzes(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Qiyinchilik Darajasi</label>
                        <select
                          value={quiz.difficulty}
                          onChange={(e) => {
                            const updated = [...homeQuizzes];
                            updated[index].difficulty = e.target.value as any;
                            setHomeQuizzes(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        >
                          <option value="Boshlang'ich">Boshlang'ich</option>
                          <option value="O'rta">O'rta</option>
                          <option value="Murakkab">Murakkab</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Daily Quotes */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Kun Psixologik Iqtiboslari</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setHomeQuotes([...homeQuotes, { text: "", author: "", role: "" }])}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  + Iqtibos Qo'shish
                </button>
              </div>

              <div className="space-y-4">
                {homeQuotes.map((quote, index) => (
                  <div key={index} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
                    <button
                      type="button"
                      onClick={() => setHomeQuotes(homeQuotes.filter((_, i) => i !== index))}
                      className="absolute top-4 right-4 text-xs text-red-500 font-bold hover:underline font-mono"
                    >
                      O'chirish
                    </button>

                    <div className="space-y-3">
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Iqtibos Matni</label>
                        <textarea
                          required
                          rows={2}
                          value={quote.text}
                          onChange={(e) => {
                            const updated = [...homeQuotes];
                            updated[index].text = e.target.value;
                            setHomeQuotes(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Muallif</label>
                          <input
                            type="text"
                            required
                            value={quote.author}
                            onChange={(e) => {
                              const updated = [...homeQuotes];
                              updated[index].author = e.target.value;
                              setHomeQuotes(updated);
                            }}
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Muallif Unvoni / Kasbi</label>
                          <input
                            type="text"
                            required
                            value={quote.role}
                            onChange={(e) => {
                              const updated = [...homeQuotes];
                              updated[index].role = e.target.value;
                              setHomeQuotes(updated);
                            }}
                            className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5: Latest Content Timeline */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>So'nggi Qo'shilgan Materiallar</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setHomeLatestTimeline([...homeLatestTimeline, { id: `item-${Date.now()}`, title: "", type: "lesson", category: "Metodika", date: new Date().toISOString().split('T')[0], link: "/topics" }])}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  + Material Qo'shish
                </button>
              </div>

              <div className="space-y-4">
                {homeLatestTimeline.map((item, index) => (
                  <div key={index} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
                    <button
                      type="button"
                      onClick={() => setHomeLatestTimeline(homeLatestTimeline.filter((_, i) => i !== index))}
                      className="absolute top-4 right-4 text-xs text-red-500 font-bold hover:underline font-mono"
                    >
                      O'chirish
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Material Sarlavhasi</label>
                        <input
                          type="text"
                          required
                          value={item.title}
                          onChange={(e) => {
                            const updated = [...homeLatestTimeline];
                            updated[index].title = e.target.value;
                            setHomeLatestTimeline(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Turi (Type)</label>
                        <select
                          value={item.type}
                          onChange={(e) => {
                            const updated = [...homeLatestTimeline];
                            updated[index].type = e.target.value;
                            setHomeLatestTimeline(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        >
                          <option value="lesson">Dars (Lesson)</option>
                          <option value="video">Video</option>
                          <option value="pdf">PDF</option>
                          <option value="article">Maqola (Article)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Kategoriya</label>
                        <input
                          type="text"
                          required
                          value={item.category}
                          onChange={(e) => {
                            const updated = [...homeLatestTimeline];
                            updated[index].category = e.target.value;
                            setHomeLatestTimeline(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Sana (masalan: 2026-08-12)</label>
                        <input
                          type="text"
                          required
                          value={item.date}
                          onChange={(e) => {
                            const updated = [...homeLatestTimeline];
                            updated[index].date = e.target.value;
                            setHomeLatestTimeline(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Havola (Link)</label>
                        <input
                          type="text"
                          required
                          value={item.link}
                          onChange={(e) => {
                            const updated = [...homeLatestTimeline];
                            updated[index].link = e.target.value;
                            setHomeLatestTimeline(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 6: Learning Path Timeline Roadmap */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Roadmap O'rganish Bosqichlari</span>
                </h3>
                <button
                  type="button"
                  onClick={() => setHomeRoadmap([...homeRoadmap, { num: `0${homeRoadmap.length + 1}`, title: "", description: "", status: "Yangi", icon: "BookOpen", color: "border-indigo-500 text-indigo-500 bg-indigo-500/10" }])}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                >
                  + Bosqich Qo'shish
                </button>
              </div>

              <div className="space-y-4">
                {homeRoadmap.map((step, index) => (
                  <div key={index} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 relative">
                    <button
                      type="button"
                      onClick={() => setHomeRoadmap(homeRoadmap.filter((_, i) => i !== index))}
                      className="absolute top-4 right-4 text-xs text-red-500 font-bold hover:underline font-mono"
                    >
                      O'chirish
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Raqami (masalan: 01)</label>
                        <input
                          type="text"
                          required
                          value={step.num}
                          onChange={(e) => {
                            const updated = [...homeRoadmap];
                            updated[index].num = e.target.value;
                            setHomeRoadmap(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Bosqich Sarlavhasi</label>
                        <input
                          type="text"
                          required
                          value={step.title}
                          onChange={(e) => {
                            const updated = [...homeRoadmap];
                            updated[index].title = e.target.value;
                            setHomeRoadmap(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Bosqich Tavsifi</label>
                        <textarea
                          required
                          rows={2}
                          value={step.description}
                          onChange={(e) => {
                            const updated = [...homeRoadmap];
                            updated[index].description = e.target.value;
                            setHomeRoadmap(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Status</label>
                        <input
                          type="text"
                          required
                          value={step.status}
                          onChange={(e) => {
                            const updated = [...homeRoadmap];
                            updated[index].status = e.target.value;
                            setHomeRoadmap(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Ikonka (Lucide Icon)</label>
                        <select
                          value={step.icon || "BookOpen"}
                          onChange={(e) => {
                            const updated = [...homeRoadmap];
                            updated[index].icon = e.target.value;
                            setHomeRoadmap(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        >
                          <option value="Flag">Flag</option>
                          <option value="BookOpen">BookOpen</option>
                          <option value="Layers">Layers</option>
                          <option value="Video">Video</option>
                          <option value="HelpCircle">HelpCircle</option>
                          <option value="CheckCircle2">CheckCircle2</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Klass/Rang Stillari</label>
                        <input
                          type="text"
                          required
                          value={step.color}
                          onChange={(e) => {
                            const updated = [...homeRoadmap];
                            updated[index].color = e.target.value;
                            setHomeRoadmap(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 7: Resource Stats */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4 transition-colors duration-300">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Library className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <span>Platforma Resurs Statistikasi (6 ta Karta)</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {homeStatsList.map((stat, index) => (
                  <div key={index} className="p-3 border border-slate-200 dark:border-slate-800 rounded-2xl space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Nomlanishi</label>
                        <input
                          type="text"
                          required
                          value={stat.label}
                          onChange={(e) => {
                            const updated = [...homeStatsList];
                            updated[index].label = e.target.value;
                            setHomeStatsList(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Qiymati (Value)</label>
                        <input
                          type="text"
                          required
                          value={stat.value}
                          onChange={(e) => {
                            const updated = [...homeStatsList];
                            updated[index].value = e.target.value;
                            setHomeStatsList(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Ikonka (Lucide Icon)</label>
                        <select
                          value={stat.icon}
                          onChange={(e) => {
                            const updated = [...homeStatsList];
                            updated[index].icon = e.target.value;
                            setHomeStatsList(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                        >
                          <option value="Library">Library</option>
                          <option value="BookOpen">BookOpen</option>
                          <option value="Video">Video</option>
                          <option value="HelpCircle">HelpCircle</option>
                          <option value="FileText">FileText</option>
                          <option value="Award">Award</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-semibold block text-slate-700 dark:text-slate-300">Klass/Rang Stillari</label>
                        <input
                          type="text"
                          required
                          value={stat.color}
                          onChange={(e) => {
                            const updated = [...homeStatsList];
                            updated[index].color = e.target.value;
                            setHomeStatsList(updated);
                          }}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-900 dark:text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ABOUT PAGE EDITOR */}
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

        {/* TAB 4: CONTACT PAGE EDITOR */}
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
