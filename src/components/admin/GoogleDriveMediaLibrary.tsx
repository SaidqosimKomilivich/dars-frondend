import { useState, useEffect, useRef, FC, ChangeEvent } from 'react';
import {
  Grid,
  List as ListIcon,
  Search,
  Filter,
  Trash2,
  Copy,
  Check,
  Eye,
  RefreshCw,
  UploadCloud,
  FileText,
  Film,
  Image as ImageIcon,
  ExternalLink,
  X,
  Replace,
  Download,
} from 'lucide-react';
import { MediaFile } from '../../types';
import { deleteMediaFile, fetchMediaList, uploadMedia } from '../../services/api';

export const GoogleDriveMediaLibrary: FC = () => {
  const [media, setMedia] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'IMAGE' | 'VIDEO' | 'DOCUMENT'>('ALL');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Selection & Modal States
  const [selectedFile, setSelectedFile] = useState<MediaFile | null>(null);
  const [previewModalFile, setPreviewModalFile] = useState<MediaFile | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [replacingId, setReplacingId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceInputRef = useRef<HTMLInputElement>(null);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const data = await fetchMediaList();
      setMedia(data);
    } catch (err) {
      console.error('Media yuklashda xatolik:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  // Filtered files
  const filteredMedia = media.filter((f) => {
    const matchesSearch = f.original_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.stored_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'ALL' || f.file_type === filterType;
    return matchesSearch && matchesType;
  });

  // Action: Copy URL to clipboard
  const handleCopyUrl = (file: MediaFile) => {
    const url = file.file_type === 'VIDEO'
      ? `${window.location.origin}/api/v1/media/stream/${file.id}`
      : `${window.location.origin}/uploads/${file.stored_name}`;
    
    navigator.clipboard.writeText(url);
    setCopiedId(file.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Action: Delete media
  const handleDelete = async (id: string) => {
    if (!window.confirm("Rostdan ham ushbu faylni o'chirmoqchimisiz?")) return;
    try {
      await deleteMediaFile(id);
      setMedia((prev) => prev.filter((item) => item.id !== id));
      if (selectedFile?.id === id) setSelectedFile(null);
      if (previewModalFile?.id === id) setPreviewModalFile(null);
    } catch (err: any) {
      alert(err.response?.data?.message || "O'chirishda xatolik yuz berdi");
    }
  };

  // Action: Upload new file
  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      await uploadMedia(file);
      await loadMedia();
    } catch (err: any) {
      alert(`Yuklashda xatolik: ${err.response?.data?.message || err.message}`);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  // Action: Replace media file
  const handleReplace = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !replacingId) return;

    try {
      setUploading(true);
      // Delete old file and upload replacement
      await deleteMediaFile(replacingId);
      await uploadMedia(file);
      await loadMedia();
      setReplacingId(null);
    } catch (err: any) {
      alert(`Almashtirishda xatolik: ${err.response?.data?.message || err.message}`);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  // Storage Stats Calculation
  const totalSizeBytes = media.reduce((acc, curr) => acc + (curr.file_size || 0), 0);
  const totalSizeMB = (totalSizeBytes / (1024 * 1024)).toFixed(2);

  return (
    <div className="space-y-6 pb-12">
      {/* Hidden File Inputs */}
      <input type="file" ref={fileInputRef} className="hidden" onChange={handleUpload} />
      <input type="file" ref={replaceInputRef} className="hidden" onChange={handleReplace} />

      {/* Top Header & Storage Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2.5">
            <UploadCloud className="w-7 h-7 text-emerald-400" />
            <span>Google Drive Usulidagi Mediateka</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Platformaning barcha rasmlari, videolari va PDF darsliklarini markaziy boshqarish
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-xs font-semibold text-slate-400 block">Jami Xotira</span>
            <span className="text-sm font-bold font-mono text-emerald-400">{totalSizeMB} MB</span>
          </div>

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
          >
            <UploadCloud className="w-4 h-4" />
            <span>{uploading ? "Yuklanmoqda..." : "Yangi Fayl Yuklash"}</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
        {/* Type Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setFilterType('ALL')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              filterType === 'ALL'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Barchasi ({media.length})</span>
          </button>
          <button
            onClick={() => setFilterType('IMAGE')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              filterType === 'IMAGE'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Rasmlar ({media.filter((m) => m.file_type === 'IMAGE').length})</span>
          </button>
          <button
            onClick={() => setFilterType('VIDEO')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              filterType === 'VIDEO'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Film className="w-3.5 h-3.5 text-purple-400" />
            <span>Videolar ({media.filter((m) => m.file_type === 'VIDEO').length})</span>
          </button>
          <button
            onClick={() => setFilterType('DOCUMENT')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
              filterType === 'DOCUMENT'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Hujjatlar ({media.filter((m) => m.file_type === 'DOCUMENT').length})</span>
          </button>
        </div>

        {/* Search & View Switcher */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Fayl nomi bo'yicha..."
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            onClick={loadMedia}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-950 border border-slate-800 hover:bg-slate-800"
            title="Yangilash"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <div className="flex items-center bg-slate-950 border border-slate-800 p-0.5 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
              title="Setka Ko'rinishi"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-slate-800 text-emerald-400' : 'text-slate-400 hover:text-white'
              }`}
              title="Ro'yxat Ko'rinishi"
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Files Display */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-40 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : filteredMedia.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800 space-y-2">
          <UploadCloud className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-base font-bold text-slate-300">Fayllar topilmadi</h3>
          <p className="text-xs text-slate-500">Hech qanday media resurs mavjud emas yoki qidiruv mos kelmadi.</p>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW (Google Drive Cards) */
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMedia.map((file) => {
            const isImage = file.file_type === 'IMAGE';
            const isVideo = file.file_type === 'VIDEO';

            return (

              <div
                key={file.id}
                onClick={() => setSelectedFile(file)}
                className={`group relative rounded-2xl bg-slate-900 border transition-all p-3 space-y-2.5 cursor-pointer hover:shadow-xl ${
                  selectedFile?.id === file.id
                    ? 'border-emerald-500 bg-slate-900/90 ring-2 ring-emerald-500/20'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Thumbnail Container */}
                <div className="relative w-full aspect-video rounded-xl bg-slate-950 overflow-hidden flex items-center justify-center border border-slate-800/80">
                  {isImage ? (
                    <img
                      src={`/uploads/${file.stored_name}`}
                      alt={file.original_name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                  ) : isVideo ? (
                    <div className="w-full h-full flex items-center justify-center bg-purple-950/30 text-purple-400">
                      <Film className="w-8 h-8" />
                    </div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-blue-950/30 text-blue-400">
                      <FileText className="w-8 h-8" />
                    </div>
                  )}

                  {/* Hover Quick Action Overlay */}
                  <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 p-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewModalFile(file);
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
                      title="Oldindan Ko'rish (Preview)"
                    >
                      <Eye className="w-4 h-4 text-emerald-400" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopyUrl(file);
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
                      title="URL dan Nusxa Olish"
                    >
                      {copiedId === file.id ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-slate-300" />
                      )}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setReplacingId(file.id);
                        replaceInputRef.current?.click();
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white"
                      title="Faylni Almashtirish (Replace)"
                    >
                      <Replace className="w-4 h-4 text-amber-400" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(file.id);
                      }}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-500/20 text-white"
                      title="O'chirish"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                </div>

                {/* File Details */}
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-white truncate" title={file.original_name}>
                    {file.original_name}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <span>{(file.file_size / (1024 * 1024)).toFixed(2)} MB</span>
                    <span className="uppercase text-emerald-400">{file.file_type}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* LIST VIEW (Table format) */
        <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-xl">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="px-4 py-3">Fayl Nomi</th>
                <th className="px-4 py-3">Turi</th>
                <th className="px-4 py-3">Hajmi</th>
                <th className="px-4 py-3">Sana</th>
                <th className="px-4 py-3 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredMedia.map((file) => (
                <tr key={file.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-4 py-3 font-semibold text-white flex items-center gap-2">
                    {file.file_type === 'IMAGE' ? (
                      <ImageIcon className="w-4 h-4 text-emerald-400" />
                    ) : file.file_type === 'VIDEO' ? (
                      <Film className="w-4 h-4 text-purple-400" />
                    ) : (
                      <FileText className="w-4 h-4 text-blue-400" />
                    )}
                    <span className="truncate max-w-xs">{file.original_name}</span>
                  </td>
                  <td className="px-4 py-3 text-[10px] font-mono text-emerald-400">{file.file_type}</td>
                  <td className="px-4 py-3 font-mono">{(file.file_size / (1024 * 1024)).toFixed(2)} MB</td>
                  <td className="px-4 py-3 text-slate-400">
                    {new Date(file.uploaded_at || Date.now()).toLocaleDateString('uz-UZ')}
                  </td>
                  <td className="px-4 py-3 text-right space-x-1">
                    <button
                      onClick={() => setPreviewModalFile(file)}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-emerald-400"
                      title="Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleCopyUrl(file)}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300"
                      title="Copy URL"
                    >
                      {copiedId === file.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => handleDelete(file.id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── PREVIEW MODAL ────────────────────────────────────────────────────── */}
      {previewModalFile && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden shadow-2xl space-y-4">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
              <div className="flex items-center gap-2 text-sm font-bold text-white truncate">
                <Eye className="w-4 h-4 text-emerald-400" />
                <span className="truncate">{previewModalFile.original_name}</span>
              </div>
              <button
                onClick={() => setPreviewModalFile(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Media Player */}
            <div className="p-6 flex items-center justify-center min-h-[300px] max-h-[500px] overflow-auto bg-slate-950/50">
              {previewModalFile.file_type === 'IMAGE' ? (
                <img
                  src={`/uploads/${previewModalFile.stored_name}`}
                  alt={previewModalFile.original_name}
                  className="max-h-[440px] max-w-full rounded-2xl object-contain shadow-2xl"
                />
              ) : previewModalFile.file_type === 'VIDEO' ? (
                <video
                  controls
                  className="w-full max-h-[440px] rounded-2xl bg-black"
                  preload="metadata"
                >
                  <source
                    src={`/api/v1/media/stream/${previewModalFile.id}`}
                    type={previewModalFile.mime_type || 'video/mp4'}
                  />
                </video>
              ) : (
                <div className="text-center space-y-4 py-8">
                  <FileText className="w-16 h-16 text-blue-400 mx-auto" />
                  <div className="text-sm font-semibold text-white">{previewModalFile.original_name}</div>
                  <a
                    href={`/api/v1/media/stream/${previewModalFile.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Brauzerda Ochish</span>
                  </a>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 border-t border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="text-slate-400 font-mono">
                Hajmi: {(previewModalFile.file_size / (1024 * 1024)).toFixed(2)} MB
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyUrl(previewModalFile)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 font-semibold"
                >
                  {copiedId === previewModalFile.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>URL Nusxalash</span>
                </button>
                <a
                  href={`/uploads/${previewModalFile.stored_name}`}
                  download={previewModalFile.original_name}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold"
                >
                  <Download className="w-4 h-4" />
                  <span>Yuklab Olish</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
