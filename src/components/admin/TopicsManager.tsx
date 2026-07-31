import { useState, FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Plus, Trash2, Pencil, Eye, Folder, CheckCircle2 } from 'lucide-react';
import { Category, Topic } from '../../types';
import { deleteTopic } from '../../services/api';

interface TopicsManagerProps {
  topics: Topic[];
  categories: Category[];
  onRefresh: () => void;
}

export const TopicsManager: FC<TopicsManagerProps> = ({
  topics,
  categories,
  onRefresh,
}) => {
  const navigate = useNavigate();
  const [msg, setMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleDelete = async (id: string) => {
    if (!window.confirm("Rostdan ham ushbu mavzuni o'chirmoqchimisiz?")) return;
    try {
      await deleteTopic(id);
      setMsg("Mavzu o'chirildi");
      onRefresh();
    } catch (err: any) {
      alert(err.response?.data?.message || "O'chirishda xatolik");
    }
  };

  const filtered = topics.filter((t: Topic) =>
    t.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <BookOpen className="w-7 h-7 text-emerald-400" />
            <span>O'quv Mavzulari Boshqaruvi</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            "Psixologik Tarbiya" fani ma'ruzalarini TipTap Rich Editor yordamida yaratish va tahrirlash
          </p>
        </div>

        <button
          onClick={() => navigate('/admin/topics/new')}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Yangi Mavzu Qo'shish</span>
        </button>
      </div>

      {msg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {msg}
          </span>
          <button onClick={() => setMsg(null)} className="font-bold">X</button>
        </div>
      )}

      {/* Filter and Table */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden space-y-4 p-6">
        <div className="flex items-center justify-between gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Mavzu nomi bo'yicha qidiruv..."
            className="w-full max-w-sm bg-slate-950 border border-slate-700 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
          <span className="text-xs text-slate-400 font-semibold">Jami: {topics.length} ta</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-6 py-3.5">Mavzu Sarlavhasi</th>
                <th className="px-6 py-3.5">Fan</th>
                <th className="px-6 py-3.5">Ko'rishlar</th>
                <th className="px-6 py-3.5">Sana</th>
                <th className="px-6 py-3.5 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((top: Topic) => {
                const categoryName = categories.find((c: Category) => c.id === top.category_id)?.title || 'Fansiz';
                return (
                  <tr key={top.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-white max-w-md truncate">{top.title}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 text-emerald-400 text-[10px] font-semibold">
                        <Folder className="w-3 h-3" /> {categoryName}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-purple-400 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> {top.views_count}
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      {new Date(top.created_at).toLocaleDateString('uz-UZ')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate(`/admin/topics/edit/${top.id}`)}
                          className="p-1.5 rounded-lg hover:bg-amber-500/20 text-amber-400"
                          title="Tahrirlash"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(top.id)}
                          className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400"
                          title="O'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
