import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft, Save, Sparkles, GraduationCap, CheckCircle2, AlertCircle,
  Power, ImageIcon, X, Globe, Tag, Eye, Clock, RefreshCw,
} from 'lucide-react';
import { Category } from '../types';
import { fetchPublicCategories, fetchAdminTopics, createTopic, updateTopic, uploadMedia } from '../services/api';
import { RichTextEditor } from '../components/editor/RichTextEditor';

// ── Autosave key ────────────────────────────────────────────────────────────
const DRAFT_KEY = 'topic_editor_draft';

interface DraftData {
  title: string;
  summary: string;
  contentHtml: string;
  categoryId: string;
  coverImageUrl: string;
  seoDescription: string;
  seoKeywords: string;
  savedAt: string;
}

// ── Cover Image Uploader ────────────────────────────────────────────────────
const CoverImageUploader: React.FC<{
  value: string;
  onChange: (url: string) => void;
  onError: (msg: string) => void;
}> = ({ value, onChange, onError }) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) { onError('Faqat JPEG, PNG, WEBP rasmlari qabul qilinadi'); return; }
    setUploading(true);
    try {
      const res = await uploadMedia(file);
      onChange(res.public_url);
    } catch { onError('Cover rasm yuklanmadi'); }
    finally { setUploading(false); e.target.value = ''; }
  };

  return (
    <div className="space-y-2">
      <label className="text-xs font-bold text-slate-300 block flex items-center gap-1.5">
        <ImageIcon className="w-3.5 h-3.5 text-teal-400" />
        Cover Rasm (Thumbnail)
      </label>

      {value ? (
        <div className="relative rounded-2xl overflow-hidden border border-slate-700 group">
          <img src={value} alt="Cover" className="w-full h-36 object-cover" />
          <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-2">
            <button type="button" onClick={() => fileRef.current?.click()}
              className="px-3 py-1.5 rounded-xl bg-teal-500 text-slate-950 text-xs font-bold">
              Almashtirish
            </button>
            <button type="button" onClick={() => onChange('')}
              className="p-1.5 rounded-xl bg-red-500 text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => fileRef.current?.click()}
          className="h-32 rounded-2xl border-2 border-dashed border-slate-700 hover:border-teal-500/60 flex flex-col items-center justify-center cursor-pointer transition-all bg-slate-950/40 hover:bg-slate-900/60"
        >
          {uploading ? (
            <RefreshCw className="w-5 h-5 text-teal-400 animate-spin" />
          ) : (
            <>
              <ImageIcon className="w-6 h-6 text-slate-600 mb-1" />
              <span className="text-xs text-slate-500">Cover rasm yuklash</span>
              <span className="text-[10px] text-slate-600 mt-0.5">JPEG, PNG, WEBP</span>
            </>
          )}
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleUpload} />
    </div>
  );
};

// ── Main Page ───────────────────────────────────────────────────────────────
export const AdminTopicEditorPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const defaultCatId = searchParams.get('category_id') || '';
  const isEditing = Boolean(id);

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [hasDraft, setHasDraft] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [categoryId, setCategoryId] = useState(defaultCatId);
  const [summary, setSummary] = useState('');
  const [contentHtml, setContentHtml] = useState('');
  const [isPublished, setIsPublished] = useState(true);
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [seoKeywords, setSeoKeywords] = useState('');
  const [slug, setSlug] = useState('');

  // Active sidebar section
  const [sidebarTab, setSidebarTab] = useState<'settings' | 'seo' | 'cover'>('settings');

  const flash = (type: 'success' | 'error', text: string) => {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 5000);
  };

  // ── Load initial data ────────────────────────────────────────────────────
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const cats = await fetchPublicCategories();
        setCategories(cats);

        if (isEditing && id) {
          const topics = await fetchAdminTopics();
          const found = topics.find(t => t.id === id);
          if (found) {
            setTitle(found.title);
            setCategoryId(found.category_id || '');
            setSummary(found.summary || '');
            setContentHtml(found.content_html || '');
            setIsPublished(found.is_published);
            setSlug(found.slug || '');
          } else {
            flash('error', 'Mavzu topilmadi');
          }
        } else {
          // Load draft if exists
          const draftRaw = localStorage.getItem(DRAFT_KEY);
          if (draftRaw) {
            try {
              const draft: DraftData = JSON.parse(draftRaw);
              setHasDraft(true);
              setLastSaved(draft.savedAt);
            } catch { /* ignore */ }
          }
        }
      } catch { flash('error', 'Ma\'lumotlar yuklanmadi'); }
      finally { setLoading(false); }
    };
    init();
  }, [id, isEditing]);

  // ── Autosave Draft ───────────────────────────────────────────────────────
  useEffect(() => {
    if (isEditing || !title.trim()) return;
    const timer = setTimeout(() => {
      const draft: DraftData = {
        title, summary, contentHtml, categoryId,
        coverImageUrl, seoDescription, seoKeywords,
        savedAt: new Date().toLocaleTimeString('uz-UZ'),
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      setLastSaved(draft.savedAt);
    }, 2000);
    return () => clearTimeout(timer);
  }, [title, summary, contentHtml, categoryId, coverImageUrl, seoDescription, seoKeywords, isEditing]);

  const loadDraft = () => {
    const draftRaw = localStorage.getItem(DRAFT_KEY);
    if (!draftRaw) return;
    try {
      const draft: DraftData = JSON.parse(draftRaw);
      setTitle(draft.title);
      setSummary(draft.summary);
      setContentHtml(draft.contentHtml);
      setCategoryId(draft.categoryId);
      setCoverImageUrl(draft.coverImageUrl);
      setSeoDescription(draft.seoDescription);
      setSeoKeywords(draft.seoKeywords);
      setHasDraft(false);
      flash('success', 'Qoralama tiklandi!');
    } catch { flash('error', 'Qoralamani tiklashda xatolik'); }
  };

  const clearDraft = () => {
    localStorage.removeItem(DRAFT_KEY);
    setHasDraft(false);
    setLastSaved(null);
  };

  // ── Save ─────────────────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!title.trim()) { flash('error', 'Mavzu sarlavhasini kiriting'); return; }

    setSaving(true);
    try {
      if (isEditing && id) {
        await updateTopic(id, {
          title,
          summary: summary || undefined,
          content_html: contentHtml || undefined,
          is_published: isPublished,
        });
        flash('success', 'Mavzu muvaffaqiyatli yangilandi!');
      } else {
        await createTopic({
          title,
          category_id: categoryId || undefined,
          summary: summary || undefined,
          content_html: contentHtml || '<p></p>',
        });
        clearDraft();
        flash('success', 'Yangi mavzu yaratildi!');
      }
      setTimeout(() => navigate('/admin/dashboard'), 1200);
    } catch (err: any) {
      flash('error', err.response?.data?.message || 'Saqlashda xatolik');
    } finally { setSaving(false); }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 text-teal-400">
        <Sparkles className="w-8 h-8 animate-spin" />
        <p className="text-sm font-semibold text-slate-400">Yuklanmoqda...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* ── Top Bar ─────────────────────────────────────────────────────── */}
      <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-slate-900/95 border-b border-slate-800 backdrop-blur-md shadow-lg">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all">
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:block">Orqaga</span>
          </button>
          <div className="w-px h-5 bg-slate-700" />
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-teal-400" />
            <span className="font-black text-white text-sm">
              {isEditing ? 'Mavzuni Tahrirlash' : 'Yangi Mavzu'}
            </span>
          </div>
          {lastSaved && (
            <div className="hidden md:flex items-center gap-1 text-[10px] text-slate-500">
              <Clock className="w-3 h-3" />
              <span>Saqlangan: {lastSaved}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {msg && (
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
              msg.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
              {msg.type === 'success' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
              <span className="hidden sm:block">{msg.text}</span>
            </div>
          )}
          <button onClick={() => setIsPublished(p => !p)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              isPublished ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
            <Power className="w-3.5 h-3.5" />
            <span>{isPublished ? 'Faol' : 'Nofaol'}</span>
          </button>
          <button onClick={handleSave} disabled={saving || !title.trim()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-lg shadow-teal-500/20 transition-all">
            <Save className="w-4 h-4" />
            {saving ? 'Saqlanmoqda...' : isEditing ? 'Saqlash' : 'Yaratish'}
          </button>
        </div>
      </div>

      {/* ── Draft Recovery Banner ────────────────────────────────────────── */}
      {hasDraft && !isEditing && (
        <div className="flex items-center justify-between px-6 py-3 bg-amber-500/10 border-b border-amber-500/20 text-amber-400 text-xs font-semibold">
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Saqlangan qoralama mavjud ({lastSaved})
          </span>
          <div className="flex gap-2">
            <button onClick={loadDraft} className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-all">
              Tiklash
            </button>
            <button onClick={clearDraft} className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-all">
              O'chirish
            </button>
          </div>
        </div>
      )}

      {/* ── Main Layout ──────────────────────────────────────────────────── */}
      <div className="flex flex-1 gap-0 overflow-hidden">

        {/* Editor Column */}
        <div className="flex-1 flex flex-col overflow-y-auto p-4 lg:p-6 space-y-4">
          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Mavzu sarlavhasi..."
            className="w-full bg-transparent text-2xl lg:text-3xl font-black text-white placeholder-slate-700 border-none outline-none py-2 resize-none"
          />

          {/* Summary */}
          <input
            type="text"
            value={summary}
            onChange={e => setSummary(e.target.value)}
            placeholder="Qisqacha tavsif (foydalanuvchiga ko'rsatiladi)..."
            className="w-full bg-transparent text-sm text-slate-400 placeholder-slate-700 border-none outline-none py-1 border-b border-slate-800 focus:border-slate-600 transition-colors"
          />

          {/* Rich Text Editor */}
          <div className="flex-1">
            <RichTextEditor
              content={contentHtml}
              onChange={setContentHtml}
              placeholder="Mavzu mazmunini shu yerga yozing. Rasm, video, jadval, fayl qo'shish mumkin..."
              minHeight="500px"
              maxHeight="calc(100vh - 280px)"
              showStats={true}
              onError={msg => flash('error', msg)}
            />
          </div>
        </div>

        {/* ── Right Sidebar ─────────────────────────────────────────────── */}
        <aside className="w-72 xl:w-80 flex-shrink-0 border-l border-slate-800 bg-slate-900/60 overflow-y-auto flex flex-col">
          {/* Sidebar Tabs */}
          <div className="flex border-b border-slate-800">
            {(['settings', 'cover', 'seo'] as const).map(tab => {
              const labels = { settings: '⚙ Sozlamalar', cover: '🖼 Cover', seo: '🔍 SEO' };
              return (
                <button key={tab} onClick={() => setSidebarTab(tab)}
                  className={`flex-1 py-2.5 text-[11px] font-bold transition-all ${
                    sidebarTab === tab ? 'text-teal-400 border-b-2 border-teal-500 bg-slate-900' : 'text-slate-500 hover:text-slate-300'
                  }`}>
                  {labels[tab]}
                </button>
              );
            })}
          </div>

          <div className="flex-1 p-4 space-y-5">
            {/* ── Settings Tab ─────────────────────────────────────────── */}
            {sidebarTab === 'settings' && (
              <>
                {/* Publish Toggle */}
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-2">Chop Etish Holati</label>
                  <button type="button" onClick={() => setIsPublished(p => !p)}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
                      isPublished ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-slate-950 border-slate-700 text-slate-400'}`}>
                    <div className="flex items-center gap-2">
                      <Power className="w-4 h-4" />
                      <span className="text-xs font-bold">{isPublished ? '● Faol (Chop etilgan)' : '○ Nofaol (Yashiringan)'}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-lg font-mono font-bold ${isPublished ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-500'}`}>
                      {isPublished ? 'ON' : 'OFF'}
                    </span>
                  </button>
                </div>

                {/* Category */}
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-2 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-teal-400" />
                    Biriktirilgan Fan
                  </label>
                  <select value={categoryId} onChange={e => setCategoryId(e.target.value)} disabled={isEditing}
                    className="w-full bg-slate-950 border border-slate-700 focus:border-teal-500 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none disabled:opacity-50 transition-all">
                    <option value="">-- Fansiz --</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.title}</option>
                    ))}
                  </select>
                </div>

                {/* Slug (read-only in edit mode) */}
                {isEditing && slug && (
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-2 flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-slate-400" />
                      URL Slug
                    </label>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-700/60 text-xs font-mono text-slate-400 break-all">
                      <span className="text-slate-600">/mavzular/</span>
                      <span className="text-teal-400">{slug}</span>
                    </div>
                  </div>
                )}

                {/* Preview link */}
                {isEditing && slug && (
                  <a href={`/topic/${slug}`} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all text-xs font-semibold">
                    <Eye className="w-4 h-4" />
                    Ko'rish (Yangi tabda)
                  </a>
                )}
              </>
            )}

            {/* ── Cover Tab ────────────────────────────────────────────── */}
            {sidebarTab === 'cover' && (
              <CoverImageUploader
                value={coverImageUrl}
                onChange={setCoverImageUrl}
                onError={msg => flash('error', msg)}
              />
            )}

            {/* ── SEO Tab ──────────────────────────────────────────────── */}
            {sidebarTab === 'seo' && (
              <>
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-2 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-teal-400" />
                    Meta Tavsif
                  </label>
                  <textarea rows={3} value={seoDescription} onChange={e => setSeoDescription(e.target.value)}
                    placeholder="Qidiruv tizimlarida ko'rinadigan qisqa tavsif (160 belgi)..."
                    className="w-full bg-slate-950 border border-slate-700 focus:border-teal-500 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none transition-all resize-none" />
                  <div className="text-right text-[10px] text-slate-600 mt-0.5">{seoDescription.length}/160</div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-teal-400" />
                    Kalit So'zlar
                  </label>
                  <input type="text" value={seoKeywords} onChange={e => setSeoKeywords(e.target.value)}
                    placeholder="psixologiya, tarbiya, shaxs, ..."
                    className="w-full bg-slate-950 border border-slate-700 focus:border-teal-500 rounded-xl px-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none transition-all" />
                  <p className="text-[10px] text-slate-600 mt-1">Vergul bilan ajrating</p>
                </div>

                {/* SEO Preview */}
                <div className="rounded-xl border border-slate-700 bg-slate-950 p-3 space-y-1.5">
                  <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-2">Google Prevyu</div>
                  <div className="text-blue-400 text-sm font-semibold line-clamp-1">{title || 'Mavzu sarlavhasi...'}</div>
                  <div className="text-emerald-400 text-[11px]">darslik.uz/mavzular/...</div>
                  <div className="text-slate-400 text-xs line-clamp-2">{seoDescription || summary || 'Meta tavsif kiritilmagan...'}</div>
                </div>
              </>
            )}
          </div>

          {/* Save Button (bottom of sidebar) */}
          <div className="p-4 border-t border-slate-800">
            <button onClick={handleSave} disabled={saving || !title.trim()}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 text-slate-950 font-bold text-sm shadow-lg shadow-teal-500/20 transition-all">
              <Save className="w-4 h-4" />
              {saving ? 'Saqlanmoqda...' : isEditing ? "O'zgarishlarni Saqlash" : 'Mavzuni Yaratish'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
