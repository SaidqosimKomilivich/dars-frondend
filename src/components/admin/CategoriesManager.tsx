import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Trash2, Pencil, Eye, BookOpen, GraduationCap, FolderOpen,
  Save, ImageIcon, Sparkles, ChevronLeft, Power
} from 'lucide-react';
import { Category, Topic } from '../../types';
import {
  createCategory, updateCategory, deleteCategory,
  createTopic, updateTopic, toggleTopicPublish, deleteTopic, uploadMedia
} from '../../services/api';
import { RichTextEditor } from '../editor/RichTextEditor';
import { Modal, ConfirmModal, ActionConfirmModal, MsgBanner } from './AdminUIHelpers';

interface Props {
  categories: Category[];
  topics: Topic[];
  onRefresh: () => void;
}

type Msg = { type: 'success' | 'error'; text: string } | null;

export const CategoriesManager: React.FC<Props> = ({ categories, topics, onRefresh }) => {
  const [msg, setMsg] = useState<Msg>(null);
  const [selectedCat, setSelectedCat] = useState<Category | null>(null);

  // Fan modals
  const [showFanModal, setShowFanModal] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [fanTitle, setFanTitle] = useState('');
  const [fanDesc, setFanDesc] = useState('');
  const [fanIcon, setFanIcon] = useState('');
  const [fanIconPreview, setFanIconPreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Fan delete confirm
  const [deletingCat, setDeletingCat] = useState<Category | null>(null);
  const [deletingCatLoading, setDeletingCatLoading] = useState(false);

  // Topic modals
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [editingTopic, setEditingTopic] = useState<Topic | null>(null);
  const [topicTitle, setTopicTitle] = useState('');
  const [topicSummary, setTopicSummary] = useState('');
  const [topicContent, setTopicContent] = useState('');
  const [topicLoading, setTopicLoading] = useState(false);
  const [showRich, setShowRich] = useState(false);

  // Topic delete confirm
  const [deletingTopic, setDeletingTopic] = useState<Topic | null>(null);
  const [deletingTopicLoading, setDeletingTopicLoading] = useState(false);

  // Topic publish toggle confirm
  const [confirmingToggleTopic, setConfirmingToggleTopic] = useState<Topic | null>(null);
  const [toggleLoading, setToggleLoading] = useState(false);

  // Topic preview modal
  const [previewTopic, setPreviewTopic] = useState<Topic | null>(null);

  const flash = (type: 'success' | 'error', text: string) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 4000);
  };

  // ── Fan handlers ───────────────────────────────────────
  const openCreateFan = () => {
    setEditingCat(null); setFanTitle(''); setFanDesc(''); setFanIcon(''); setFanIconPreview('');
    setShowFanModal(true);
  };

  const openEditFan = (cat: Category) => {
    setEditingCat(cat); setFanTitle(cat.title); setFanDesc(cat.description || '');
    setFanIcon(cat.icon || ''); setFanIconPreview(cat.icon || '');
    setShowFanModal(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; if (!file) return;
    setUploading(true);
    try {
      const r = await uploadMedia(file);
      setFanIcon(r.public_url);
      setFanIconPreview(r.public_url);
    } catch {
      flash('error', 'Rasm yuklanmadi');
    } finally {
      setUploading(false);
    }
  };

  const handleFanSave = async (e: React.FormEvent) => {
    e.preventDefault(); if (!fanTitle.trim()) return;
    setSaving(true);
    try {
      if (editingCat) {
        const updated = await updateCategory(editingCat.id, {
          title: fanTitle, description: fanDesc || undefined, icon: fanIcon || undefined
        });
        if (selectedCat?.id === editingCat.id) setSelectedCat(updated);
        flash('success', 'Fan yangilandi');
      } else {
        await createCategory(fanTitle, fanDesc || undefined, fanIcon || undefined);
        flash('success', "Fan qo'shildi");
      }
      setShowFanModal(false);
      onRefresh();
    } catch (err: any) {
      flash('error', err.response?.data?.message || 'Xatolik');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCat = async () => {
    if (!deletingCat) return;
    setDeletingCatLoading(true);
    try {
      await deleteCategory(deletingCat.id);
      flash('success', "Fan o'chirildi");
      if (selectedCat?.id === deletingCat.id) setSelectedCat(null);
      setDeletingCat(null);
      onRefresh();
    } catch (err: any) {
      flash('error', err.response?.data?.message || "O'chirishda xatolik");
    } finally {
      setDeletingCatLoading(false);
    }
  };

  const navigate = useNavigate();

  // ── Topic handlers ──────────────────────────────────────
  const openAddTopic = () => {
    if (selectedCat) {
      navigate(`/admin/topics/new?category_id=${selectedCat.id}`);
    } else {
      navigate('/admin/topics/new');
    }
  };

  const openEditTopic = (t: Topic) => {
    navigate(`/admin/topics/edit/${t.id}`);
  };

  const handleTopicSave = async (e: React.FormEvent) => {
    e.preventDefault(); if (!topicTitle.trim() || !selectedCat) return;
    setTopicLoading(true);
    try {
      if (editingTopic) {
        await updateTopic(editingTopic.id, {
          title: topicTitle, summary: topicSummary || undefined, content_html: topicContent || undefined
        });
        flash('success', 'Mavzu yangilandi');
      } else {
        await createTopic({
          title: topicTitle, category_id: selectedCat.id,
          summary: topicSummary || undefined, content_html: topicContent || '<p></p>'
        });
        flash('success', "Mavzu qo'shildi");
      }
      setShowTopicModal(false);
      onRefresh();
    } catch (err: any) {
      flash('error', err.response?.data?.message || 'Xatolik');
    } finally {
      setTopicLoading(false);
    }
  };

  const handleDeleteTopic = async () => {
    if (!deletingTopic) return;
    setDeletingTopicLoading(true);
    try {
      await deleteTopic(deletingTopic.id);
      flash('success', "Mavzu o'chirildi");
      setDeletingTopic(null);
      onRefresh();
    } catch (err: any) {
      flash('error', err.response?.data?.message || "O'chirishda xatolik");
    } finally {
      setDeletingTopicLoading(false);
    }
  };

  const handleExecuteTogglePublish = async () => {
    if (!confirmingToggleTopic) return;
    setToggleLoading(true);
    try {
      const isPublished = confirmingToggleTopic.is_published;
      await toggleTopicPublish(confirmingToggleTopic.id, !isPublished);
      flash('success', isPublished ? "Mavzu faolsizlantirildi (yashirildi)" : "Mavzu faollashtirildi (ko'rsatildi)");
      setConfirmingToggleTopic(null);
      onRefresh();
    } catch (err: any) {
      flash('error', "Holatni o'zgartirishda xatolik");
    } finally {
      setToggleLoading(false);
    }
  };

  const catTopics = (id: string) => topics.filter(t => t.category_id === id);

  // ── Fan modal form ─────────────────────────────────────
  const FanModalContent = (
    <form onSubmit={handleFanSave} className="space-y-4">
      <div>
        <label className="text-xs font-semibold text-slate-300 block mb-1">Fan Nomi *</label>
        <input
          required value={fanTitle} onChange={e => setFanTitle(e.target.value)}
          placeholder="Masalan: Shaxs Psixologiyasi"
          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-300 block mb-1">Tavsifi</label>
        <input
          value={fanDesc} onChange={e => setFanDesc(e.target.value)}
          placeholder="Fan haqida qisqacha..."
          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
        />
      </div>
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-300 block">Fan Rasmi</label>
        <div className="flex gap-2">
          <input
            type="text" value={fanIcon} onChange={e => { setFanIcon(e.target.value); setFanIconPreview(e.target.value); }}
            placeholder="/uploads/... yoki https://..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
          />
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          <button
            type="button" onClick={() => fileRef.current?.click()} disabled={uploading}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all whitespace-nowrap"
          >
            <ImageIcon className="w-4 h-4" />{uploading ? 'Yuklanmoqda...' : 'Yuklash'}
          </button>
        </div>
        {fanIconPreview && (
          <div className="flex items-center gap-3 mt-2">
            <img src={fanIconPreview} alt="" onError={() => setFanIconPreview('')}
              className="w-16 h-16 rounded-xl object-cover border border-slate-700" />
            <button type="button" onClick={() => { setFanIcon(''); setFanIconPreview(''); }}
              className="text-xs text-red-400 hover:text-red-300">Rasmni olib tashlash</button>
          </div>
        )}
      </div>
      <div className="flex gap-3 pt-3 border-t border-slate-800">
        <button
          type="button" onClick={() => setShowFanModal(false)}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
        >
          Bekor qilish
        </button>
        <button
          type="submit" disabled={saving || !fanTitle.trim()}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 transition-all"
        >
          <Save className="w-4 h-4" />{saving ? 'Saqlanmoqda...' : editingCat ? 'Yangilash' : 'Saqlash'}
        </button>
      </div>
    </form>
  );

  // ── Topic modal form ───────────────────────────────────
  const TopicModalContent = (
    <form onSubmit={handleTopicSave} className="space-y-4">
      <div>
        <label className="text-xs font-semibold text-slate-300 block mb-1">Sarlavha *</label>
        <input
          required value={topicTitle} onChange={e => setTopicTitle(e.target.value)}
          placeholder="Mavzu sarlavhasi"
          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
        />
      </div>
      <div>
        <label className="text-xs font-semibold text-slate-300 block mb-1">Qisqacha annotatsiya</label>
        <input
          value={topicSummary} onChange={e => setTopicSummary(e.target.value)}
          placeholder="1-2 jumlali tavsif..."
          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
        />
      </div>
      <div>
        <button type="button" onClick={() => setShowRich(p => !p)} className="text-xs text-teal-400 hover:text-teal-300 underline underline-offset-2">
          {showRich ? 'Muharririni yashirish' : '+ Kontent matni (TipTap Editor)'}
        </button>
        {showRich && <div className="mt-2"><RichTextEditor content={topicContent} onChange={setTopicContent} placeholder="Mavzu matni..." /></div>}
      </div>
      <div className="flex gap-3 pt-2 border-t border-slate-800">
        <button
          type="button" onClick={() => setShowTopicModal(false)}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
        >
          Bekor qilish
        </button>
        <button
          type="submit" disabled={topicLoading || !topicTitle.trim()}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 transition-all"
        >
          <Plus className="w-4 h-4" />{topicLoading ? 'Saqlanmoqda...' : editingTopic ? 'Yangilash' : "Qo'shish"}
        </button>
      </div>
    </form>
  );

  // ── Detail View ────────────────────────────────────────
  if (selectedCat) {
    const its = catTopics(selectedCat.id);
    return (
      <div className="space-y-6 pb-16">
        {msg && <MsgBanner type={msg.type} text={msg.text} onClose={() => setMsg(null)} />}

        {/* Header */}
        <div className="relative overflow-hidden p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 border border-teal-500/20 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(20,184,166,0.10),transparent_60%)]" />
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedCat(null)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
                title="Barcha fanlarga qaytish"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {selectedCat.icon
                ? <img src={selectedCat.icon} alt={selectedCat.title} className="w-14 h-14 rounded-2xl object-cover border border-teal-500/30" />
                : <div className="w-14 h-14 rounded-2xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center"><GraduationCap className="w-7 h-7 text-teal-400" /></div>}
              <div>
                <h2 className="text-2xl font-black text-white">{selectedCat.title}</h2>
                {selectedCat.description && <p className="text-xs text-slate-400 mt-0.5">{selectedCat.description}</p>}
              </div>
            </div>
            <button
              onClick={openAddTopic}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold shadow-lg shadow-teal-500/20 transition-all"
            >
              <Plus className="w-4 h-4" /> Mavzu Qo'shish
            </button>
          </div>
        </div>

        {/* Topics list */}
        <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
          <div className="p-5 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-teal-400" />Mavzular ro'yxati
            </h3>
            <span className="text-xs font-mono text-teal-400 bg-teal-500/10 border border-teal-500/20 px-3 py-1 rounded-lg">
              {its.length} ta mavzu
            </span>
          </div>

          {its.length === 0 ? (
            <div className="py-16 text-center text-slate-600">
              <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Hozircha shu fanga biriktirilgan mavzu yo'q</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-800">
              {its.map((t, i) => (
                <div key={t.id} className="flex items-center gap-3 p-4 hover:bg-slate-800/40 transition-all">
                  <span className="text-xs font-mono text-slate-600 w-6 text-center flex-shrink-0">{i + 1}</span>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-white text-sm truncate">{t.title}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${
                        t.is_published
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {t.is_published ? 'Faol (Chop etilgan)' : 'Nofaol (Yashiringan)'}
                      </span>
                    </div>
                    {t.summary && <p className="text-xs text-slate-500 truncate">{t.summary}</p>}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {/* Publish toggle button */}
                    <button
                      onClick={() => setConfirmingToggleTopic(t)}
                      title={t.is_published ? "Mavzuni faolsizlantirish" : "Mavzuni faollashtirish"}
                      className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        t.is_published
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/20'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      <Power className="w-3.5 h-3.5" />
                      <span>{t.is_published ? 'Faol' : 'Nofaol'}</span>
                    </button>

                    {/* View preview in new page */}
                    <a
                      href={`/topic/${t.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/20 transition-all flex items-center justify-center"
                      title="Mavzuni yangi sahifada ko'rish"
                    >
                      <Eye className="w-4 h-4" />
                    </a>

                    {/* Edit button */}
                    <button
                      onClick={() => openEditTopic(t)}
                      className="p-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 transition-all"
                      title="Mavzuni tahrirlash"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    {/* Delete button */}
                    <button
                      onClick={() => setDeletingTopic(t)}
                      className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
                      title="Mavzuni o'chirish"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Topic Create / Edit Modal */}
        {showTopicModal && (
          <Modal
            title={editingTopic ? 'Mavzuni Tahrirlash' : `"${selectedCat.title}" ga mavzu qo'shish`}
            icon={<Sparkles className="w-5 h-5 text-teal-400" />}
            onClose={() => setShowTopicModal(false)}
          >
            {TopicModalContent}
          </Modal>
        )}

        {/* Topic Delete Confirmation Modal */}
        {deletingTopic && (
          <ConfirmModal
            title="Mavzuni o'chirish"
            message={`"${deletingTopic.title}" mavzusini o'chirmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi.`}
            onConfirm={handleDeleteTopic}
            onClose={() => setDeletingTopic(null)}
            loading={deletingTopicLoading}
          />
        )}

        {/* Topic Toggle Publish Confirmation Modal */}
        {confirmingToggleTopic && (
          <ActionConfirmModal
            title={confirmingToggleTopic.is_published ? "Mavzuni Faolsizlantirish" : "Mavzuni Faollashtirish"}
            message={
              confirmingToggleTopic.is_published
                ? `"${confirmingToggleTopic.title}" mavzusini faolsizlantirmoqchimisiz? U foydalanuvchilarga ko'rinmaydigan bo'ladi.`
                : `"${confirmingToggleTopic.title}" mavzusini faollashtirmoqchimisiz? U foydalanuvchilarga ko'rinadigan bo'ladi.`
            }
            confirmText={confirmingToggleTopic.is_published ? "Faolsizlantirish" : "Faollashtirish"}
            confirmVariant={confirmingToggleTopic.is_published ? "warning" : "success"}
            icon={<Power className={`w-6 h-6 ${confirmingToggleTopic.is_published ? "text-amber-400" : "text-emerald-400"}`} />}
            onConfirm={handleExecuteTogglePublish}
            onClose={() => setConfirmingToggleTopic(null)}
            loading={toggleLoading}
          />
        )}

        {/* Topic Preview Modal */}
        {previewTopic && (
          <Modal
            title="Mavzu Prevyusi"
            icon={<Eye className="w-5 h-5 text-blue-400" />}
            onClose={() => setPreviewTopic(null)}
            maxW="max-w-4xl"
          >
            <div className="space-y-6">
              {/* Header Banner */}
              <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                    previewTopic.is_published
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                  }`}>
                    {previewTopic.is_published ? '● Chop etilgan (Faol)' : '○ Faolsizlantirilgan (Nofaol)'}
                  </span>
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4 text-slate-500" />{previewTopic.views_count} marta ko'rilgan
                    </span>
                    <span>Sana: {new Date(previewTopic.created_at).toLocaleDateString('uz-UZ')}</span>
                  </div>
                </div>

                <h1 className="text-2xl font-black text-white">{previewTopic.title}</h1>
                {previewTopic.summary && (
                  <p className="text-sm text-slate-300 italic bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    "{previewTopic.summary}"
                  </p>
                )}
              </div>

              {/* Content Box */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 max-h-[60vh] overflow-y-auto">
                {previewTopic.content_html ? (
                  <div
                    className="prose prose-invert max-w-none text-slate-200 text-sm leading-relaxed space-y-4"
                    dangerouslySetInnerHTML={{ __html: previewTopic.content_html }}
                  />
                ) : (
                  <p className="text-slate-500 italic text-center py-8">Mavzu matni hali kiritilmagan.</p>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <button
                  onClick={() => setPreviewTopic(null)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Yopish
                </button>
                <a
                  href={`/mavzular/${previewTopic.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-400 text-slate-950 font-bold text-xs shadow-lg shadow-blue-500/20 transition-all"
                >
                  <span>Alohida sahifada ochish ↗</span>
                </a>
              </div>
            </div>
          </Modal>
        )}

        {/* Fan Edit Modal */}
        {showFanModal && (
          <Modal
            title={editingCat ? 'Fanni Tahrirlash' : "Yangi Fan Qo'shish"}
            icon={<Pencil className="w-5 h-5 text-amber-400" />}
            onClose={() => setShowFanModal(false)}
          >
            {FanModalContent}
          </Modal>
        )}
      </div>
    );
  }

  // ── List View ──────────────────────────────────────────
  return (
    <div className="space-y-8 pb-16">
      {msg && <MsgBanner type={msg.type} text={msg.text} onClose={() => setMsg(null)} />}

      {/* Header */}
      <div className="relative overflow-hidden p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-teal-950 border border-teal-500/20 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(20,184,166,0.12),transparent_60%)]" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
              <GraduationCap className="w-7 h-7 text-teal-400" />Fanlarni Boshqarish
            </h2>
            <p className="text-xs text-slate-400 mt-1">Fan kartasiga bosib uning mavzularini ko'ring va boshqaring</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-teal-400 bg-teal-500/10 border border-teal-500/30 px-4 py-2 rounded-xl">
              {categories.length} ta fan
            </span>
            <button
              onClick={openCreateFan}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 transition-all"
            >
              <Plus className="w-4 h-4" />Yangi Fan
            </button>
          </div>
        </div>
      </div>

      {/* Cards */}
      {categories.length === 0 ? (
        <div className="py-16 text-center rounded-3xl bg-slate-900 border border-slate-800 text-slate-500">
          <GraduationCap className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>Hozircha fan qo'shilmagan</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {categories.map(cat => {
            const count = catTopics(cat.id).length;
            return (
              <div
                key={cat.id}
                className="group rounded-3xl bg-slate-900 border border-slate-800 hover:border-teal-500/40 shadow-xl transition-all overflow-hidden cursor-pointer"
                onClick={() => setSelectedCat(cat)}
              >
                <div className="relative h-36 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden">
                  {cat.icon ? (
                    <img src={cat.icon} alt={cat.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300" />
                  ) : (
                    <GraduationCap className="w-16 h-16 text-teal-500/30 group-hover:text-teal-400/50 transition-colors" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                </div>
                <div className="p-5 space-y-3">
                  <div>
                    <h4 className="font-bold text-white text-base group-hover:text-teal-300 transition-colors">{cat.title}</h4>
                    {cat.description && <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{cat.description}</p>}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs text-teal-400 font-semibold">
                      <BookOpen className="w-3.5 h-3.5" />{count} ta mavzu
                    </span>
                    <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => openEditFan(cat)}
                        className="p-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 transition-all"
                        title="Tahrirlash"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeletingCat(cat)}
                        className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
                        title="O'chirish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setSelectedCat(cat)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-500/10 hover:bg-teal-500/20 text-teal-400 border border-teal-500/20 text-[10px] font-bold transition-all"
                      >
                        <FolderOpen className="w-3.5 h-3.5" />Ochish
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showFanModal && (
        <Modal
          title={editingCat ? 'Fanni Tahrirlash' : "Yangi Fan Qo'shish"}
          icon={editingCat ? <Pencil className="w-5 h-5 text-amber-400" /> : <Plus className="w-5 h-5 text-teal-400" />}
          onClose={() => setShowFanModal(false)}
        >
          {FanModalContent}
        </Modal>
      )}

      {deletingCat && (
        <ConfirmModal
          title="Fanni o'chirish"
          message={`"${deletingCat.title}" fanini o'chirmoqchimisiz? Fan ichidagi barcha mavzular ham o'chirilishi mumkin.`}
          onConfirm={handleDeleteCat}
          onClose={() => setDeletingCat(null)}
          loading={deletingCatLoading}
        />
      )}
    </div>
  );
};
