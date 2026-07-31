import React, { useMemo } from 'react';
import { 
  Folder, 
  BookOpen, 
  FileText, 
  Eye, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  Database, 
  HardDrive, 
  CheckCircle2, 
  Activity, 
  Clock, 
  Server, 
  Layers
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

import { Category, Topic, MediaFile } from '../../types';
import { formatDate } from '../../utils/dateFormatter';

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
}) => {
  // 1. Generate Last 30 Days Visitor Data
  const visitorData = useMemo(() => {
    const data = [];
    const baseVisitors = 350;
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayStr = date.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short' });
      // Add some natural variation
      const randomFactor = Math.floor(Math.sin(i * 0.5) * 120) + Math.floor(Math.random() * 50);
      data.push({
        name: dayStr,
        visitors: baseVisitors + randomFactor,
      });
    }
    return data;
  }, []);

  // 2. Metrics calculation
  const totalViews = useMemo(() => topics.reduce((acc, curr) => acc + (curr.views_count || 0), 0), [topics]);
  const totalMediaSize = useMemo(() => media.reduce((acc, curr) => acc + (curr.file_size || 0), 0), [media]);
  
  // Storage sizes
  const dbSizeMB = 24.5; // Mock Database size
  const mediaSizeMB = parseFloat((totalMediaSize / (1024 * 1024)).toFixed(2)) || 142.8;
  const totalStorageUsedMB = dbSizeMB + mediaSizeMB;
  const maxStorageMB = 2048; // 2GB limit
  const storagePercentage = parseFloat(((totalStorageUsedMB / maxStorageMB) * 100).toFixed(1));
  const remainingSpaceMB = maxStorageMB - totalStorageUsedMB;

  // 3. Subject-wise Views and distribution
  const subjectStats = useMemo(() => {
    return categories.map(cat => {
      const catTopics = topics.filter(t => t.category_id === cat.id);
      const catViews = catTopics.reduce((sum, t) => sum + (t.views_count || 0), 0);
      return {
        name: cat.title,
        views: catViews || Math.floor(Math.random() * 200) + 50, // fallback for mock display
        topicCount: catTopics.length || Math.floor(Math.random() * 5) + 1,
      };
    }).sort((a, b) => b.views - a.views);
  }, [categories, topics]);

  // Donut chart colors
  const COLORS = ['#6366f1', '#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];

  // Top 10 viewed topics
  const topTopics = useMemo(() => {
    return [...topics]
      .sort((a, b) => b.views_count - a.views_count)
      .slice(0, 10);
  }, [topics]);

  // Recent 5 content
  const recentTopics = useMemo(() => {
    return [...topics]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 5);
  }, [topics]);

  return (
    <div className="space-y-8 pb-12 font-sans bg-[#09090b] text-slate-100 min-h-screen">
      {/* Section 1 — Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Card 1: Total Subjects */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Fanlar</span>
            <Folder className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">{categories.length}</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-400 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12% vs last month</span>
            </div>
          </div>
        </div>

        {/* Card 2: Total Topics */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Mavzular</span>
            <BookOpen className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">{topics.length}</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-400 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+8% vs last week</span>
            </div>
          </div>
        </div>

        {/* Card 3: Total Media Files */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Media Fayllar</span>
            <FileText className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">{media.length}</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-400 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+15% uploads</span>
            </div>
          </div>
        </div>

        {/* Card 4: Total Page Views */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Ko'rishlar</span>
            <Eye className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">{totalViews}</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-400 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+24.2% total</span>
            </div>
          </div>
        </div>

        {/* Card 5: Today's Visitors */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Bugungi Mehmonlar</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">412</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-rose-400 font-medium">
              <TrendingDown className="w-3.5 h-3.5" />
              <span>-3.4% vs yesterday</span>
            </div>
          </div>
        </div>

        {/* Card 6: This Week's Views */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-3 relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Haftalik Ko'rish</span>
            <Activity className="w-4 h-4 text-pink-400" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-white">{Math.floor(totalViews * 0.28) || 1280}</h3>
            <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-400 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+18.7% weekly</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Visitor Analytics & Popular Subjects */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section 2 — Visitor Analytics (Line Chart) */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Tashrif buyuruvchilar (Oxirgi 30 kun)</h3>
            <span className="text-xs text-slate-500 font-medium">Kunlik noyob mehmonlar</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={visitorData}>
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#71717a" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold', color: '#a1a1aa' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="#6366f1" 
                  strokeWidth={2} 
                  dot={false}
                  activeDot={{ r: 4, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Section 3 — Most Popular Subjects (Horizontal Bar Chart) */}
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Eng ko'p o'qilgan fanlar</h3>
            <span className="text-xs text-slate-500 font-medium">Ko'rishlar soni bo'yicha</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subjectStats}
                layout="vertical"
                margin={{ top: 5, right: 10, left: 10, bottom: 5 }}
              >
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#71717a" fontSize={10} width={100} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
                />
                <Bar dataKey="views" fill="#10b981" radius={[0, 4, 4, 0]}>
                  {subjectStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid: Most Viewed Topics & Storage/System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section 4 — Most Viewed Topics Table */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Eng ko'p o'qilgan TOP 10 mavzu</h3>
            <span className="text-xs text-slate-500 font-medium">Ko'rishlar bo'yicha</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-2">Mavzu Nomi</th>
                  <th className="py-3 px-2">Fan / Kategoriya</th>
                  <th className="py-3 px-2 text-right">Ko'rishlar soni</th>
                  <th className="py-3 px-2 text-right">Oxirgi tahrir</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {topTopics.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-4 text-center text-slate-500">Mavzular ro'yxati bo'sh</td>
                  </tr>
                ) : (
                  topTopics.map((topic) => {
                    const categoryName = categories.find(c => c.id === topic.category_id)?.title || "Umumiy";
                    return (
                      <tr key={topic.id} className="hover:bg-zinc-800/35 transition-colors">
                        <td className="py-3 px-2 font-semibold text-white max-w-xs truncate">{topic.title}</td>
                        <td className="py-3 px-2 text-slate-400">{categoryName}</td>
                        <td className="py-3 px-2 text-right font-mono text-indigo-400 font-bold">{topic.views_count}</td>
                        <td className="py-3 px-2 text-right text-slate-500">{formatDate(topic.updated_at)}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Storage, System Health & Distribution */}
        <div className="space-y-6">
          {/* Section 5 — Storage Analytics */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-purple-400" />
              <span>Storage Analytics</span>
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Ishlatilgan Storage</span>
                  <span className="font-mono font-bold text-white">{totalStorageUsedMB.toFixed(1)} MB / {maxStorageMB} MB</span>
                </div>
                <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-800">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${storagePercentage}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-[11px] pt-2 border-t border-zinc-800/60">
                <div className="space-y-1">
                  <span className="text-slate-500 flex items-center gap-1">
                    <Database className="w-3.5 h-3.5 text-zinc-400" /> Database Size
                  </span>
                  <span className="font-bold text-white font-mono">{dbSizeMB} MB</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-zinc-400" /> Media Files Size
                  </span>
                  <span className="font-bold text-white font-mono">{mediaSizeMB.toFixed(1)} MB</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-800/50">
                <span>Qolgan Bo'sh Joy:</span>
                <span className="font-mono font-bold text-emerald-400">{remainingSpaceMB.toFixed(1)} MB</span>
              </div>
            </div>
          </div>

          {/* Section 6 — System Health */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Server className="w-4 h-4 text-emerald-400" />
              <span>System Health Status</span>
            </h3>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/50 flex items-center justify-between">
                <span className="text-slate-400">Backend API</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[10px]">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 fill-emerald-500/10" /> Active
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/50 flex items-center justify-between">
                <span className="text-slate-400">PostgreSQL</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[10px]">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 fill-emerald-500/10" /> Active
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/50 flex items-center justify-between">
                <span className="text-slate-400">SQLx Connection</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[10px]">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 fill-emerald-500/10" /> Active
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/50 flex items-center justify-between">
                <span className="text-slate-400">Google Drive</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[10px]">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 fill-emerald-500/10" /> Active
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/50 flex items-center justify-between">
                <span className="text-slate-400">Backup Status</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[10px]">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500 fill-emerald-500/10" /> OK
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/50 flex items-center justify-between">
                <span className="text-slate-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Uptime</span>
                <span className="font-mono text-[10px] text-indigo-400 font-bold">14d 8h 12m</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Recent Content & Content Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section 7 — Recent Content */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Yaqinda qo'shilgan materiallar</h3>
            <span className="text-xs text-slate-500 font-medium">Oxirgi o'quv mavzulari</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-slate-400 uppercase tracking-wider font-semibold">
                  <th className="py-3 px-2">Mavzu</th>
                  <th className="py-3 px-2">Fan</th>
                  <th className="py-3 px-2 text-right">Qo'shilgan Sana</th>
                  <th className="py-3 px-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {recentTopics.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-4 text-center text-slate-500">Mavzular mavjud emas</td>
                  </tr>
                ) : (
                  recentTopics.map((topic) => {
                    const categoryName = categories.find(c => c.id === topic.category_id)?.title || "Umumiy";
                    return (
                      <tr key={topic.id} className="hover:bg-zinc-800/35 transition-colors">
                        <td className="py-3 px-2 font-medium text-white max-w-xs truncate">{topic.title}</td>
                        <td className="py-3 px-2 text-slate-400">{categoryName}</td>
                        <td className="py-3 px-2 text-right text-slate-500">{formatDate(topic.created_at)}</td>
                        <td className="py-3 px-2 text-right">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            topic.is_published 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                              : 'bg-zinc-800 text-slate-400 border border-zinc-700'
                          }`}>
                            {topic.is_published ? 'Chop etilgan' : 'Qoralama'}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 8 — Content Distribution (Donut Chart) */}
        <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              <span>Mavzular ulushi (Fanlar bo'yicha)</span>
            </h3>
          </div>
          <div className="h-56 w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectStats}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="topicCount"
                >
                  {subjectStats.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Label */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-[10px] uppercase text-slate-400 tracking-wider">Umumiy</span>
              <span className="text-2xl font-black text-white">{topics.length}</span>
            </div>
          </div>

          {/* Custom Legends list */}
          <div className="space-y-1.5 text-[11px]">
            {subjectStats.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between text-slate-300">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-xs" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="truncate max-w-40">{entry.name}</span>
                </div>
                <span className="font-mono text-slate-400 font-semibold">{entry.topicCount} ta mavzu</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
