import { useState, useEffect, FC } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Folder,
  UploadCloud,
  Settings,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react';
import { Category, Topic, MediaFile } from '../types';
import { fetchPublicCategories, fetchAdminTopics, fetchMediaList } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { useTheme } from '../context/ThemeContext';

// Tab Views
import { DashboardOverview } from '../components/admin/DashboardOverview';
import { TopicsManager } from '../components/admin/TopicsManager';
import { CategoriesManager } from '../components/admin/CategoriesManager';
import { GoogleDriveMediaLibrary } from '../components/admin/GoogleDriveMediaLibrary';
import { PlatformSettings } from '../components/admin/PlatformSettings';

export const AdminDashboardPage: FC = () => {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Shared Data States
  const [categories, setCategories] = useState<Category[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [media, setMedia] = useState<MediaFile[]>([]);

  const loadData = async () => {
    try {
      const [cats, tops, meds] = await Promise.all([
        fetchPublicCategories(),
        fetchAdminTopics(),
        fetchMediaList().catch(() => []),
      ]);
      setCategories(cats);
      setTopics(tops);
      setMedia(meds);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'topics', label: 'Mavzular', icon: BookOpen, count: topics.length },
    { id: 'categories', label: 'Fanlar', icon: Folder, count: categories.length },
    { id: 'media', label: 'Media Library (Drive)', icon: UploadCloud, count: media.length, highlight: true },
    { id: 'settings', label: 'Sozlamalar', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row transition-colors duration-300">
      {/* Mobile Top Navbar */}
      <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <span className="font-bold text-slate-900 dark:text-white text-base">Admin Panel</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
          </button>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Enterprise Sidebar */}
      <aside
        className={`fixed md:sticky top-0 z-40 w-64 h-screen bg-white dark:bg-slate-900/95 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-4 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Logo / Admin Header */}
          <div className="flex items-center justify-between px-2 py-3 border-b border-slate-200 dark:border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-sm font-black text-slate-900 dark:text-white block truncate max-w-27.5">{user?.full_name || 'Administrator'}</span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 block font-mono">ROLE: {user?.role || 'ADMIN'}</span>
              </div>
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
              title={theme === 'dark' ? "Yorug' rejim" : "Tungi rejim"}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-emerald-600 dark:bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                      : item.highlight
                      ? 'bg-emerald-50 dark:bg-slate-800/80 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30 hover:bg-emerald-100 dark:hover:bg-slate-800'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.count !== undefined && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                        active
                          ? 'bg-emerald-800 text-white dark:bg-slate-950 dark:text-emerald-400'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-400'
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer (Logout) */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 dark:bg-red-500/10 hover:bg-red-100 dark:hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/30 text-xs font-bold transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Tizimdan Chiqish</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl mx-auto overflow-y-auto">
        {activeTab === 'dashboard' && (
          <DashboardOverview
            topics={topics}
            categories={categories}
            media={media}
            onNavigateTab={setActiveTab}
          />
        )}
        {activeTab === 'topics' && (
          <TopicsManager
            topics={topics}
            categories={categories}
            onRefresh={loadData}
          />
        )}
        {activeTab === 'categories' && (
          <CategoriesManager
            categories={categories}
            topics={topics}
            onRefresh={loadData}
          />
        )}
        {activeTab === 'media' && <GoogleDriveMediaLibrary />}
        {activeTab === 'settings' && <PlatformSettings />}
      </main>
    </div>
  );
};
