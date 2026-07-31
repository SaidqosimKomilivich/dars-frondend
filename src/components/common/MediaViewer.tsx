import { FC } from 'react';
import { FileText, Download, Image as ImageIcon, ExternalLink, Film } from 'lucide-react';

import { MediaFile } from '../../types';

interface MediaViewerProps {
  files: MediaFile[];
}

export const MediaViewer: FC<MediaViewerProps> = ({ files }) => {
  if (!files || files.length === 0) return null;

  const images = files.filter((f) => f.file_type === 'IMAGE');
  const videos = files.filter((f) => f.file_type === 'VIDEO');
  const documents = files.filter((f) => f.file_type === 'DOCUMENT' || f.file_type === 'OTHER');

  return (
    <div className="space-y-8 my-8 border-t border-slate-800/80 pt-8">
      {/* 1. Images Gallery */}
      {images.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-emerald-400" />
            <span>Mavzuga oid rasmlar ({images.length})</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((img) => {
              const srcUrl = img.file_path ? `/uploads/images/${img.stored_name}` : `/uploads/${img.stored_name}`;
              return (
                <div key={img.id} className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 aspect-video shadow-lg">
                  <img
                    src={srcUrl}
                    alt={img.original_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                    <span className="text-white text-xs font-medium truncate max-w-[80%]">{img.original_name}</span>
                    <a
                      href={srcUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      title="To'liq hajmda ko'rish"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. Video Player with HTTP Range Streaming */}
      {videos.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Film className="w-5 h-5 text-purple-400" />
            <span>Video ma'ruzalar (HTTP Range Streaming)</span>
          </h3>
          <div className="space-y-4">
            {videos.map((vid) => {
              // HTTP Range streaming endpoint
              const streamUrl = `/api/v1/media/stream/${vid.id}`;
              return (
                <div key={vid.id} className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl">
                  <video
                    controls
                    className="w-full max-h-[480px] bg-black"
                    preload="metadata"
                  >
                    <source src={streamUrl} type={vid.mime_type || 'video/mp4'} />
                    Brauzeringiz video ijro etishni qo'llab-quvvatlamaydi.
                  </video>
                  <div className="p-4 bg-slate-900 text-white text-sm font-medium flex items-center justify-between border-t border-slate-800">
                    <span className="truncate max-w-[70%] font-semibold">{vid.original_name}</span>
                    <a
                      href={streamUrl}
                      download={vid.original_name}
                      className="flex items-center gap-1.5 text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/40 hover:bg-purple-500 hover:text-slate-950 px-3.5 py-1.5 rounded-xl transition-all"
                    >
                      <Download className="w-4 h-4" />
                      <span>Videoni yuklash</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Documents & Attachments */}
      {documents.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-400" />
            <span>Biriktirilgan PDF va O'quv Fayllari</span>
          </h3>
          <div className="divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/90 overflow-hidden shadow-lg">
            {documents.map((doc) => {
              const docUrl = `/api/v1/media/stream/${doc.id}`;
              return (
                <div key={doc.id} className="p-4 flex items-center justify-between hover:bg-slate-800/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-slate-100 block">{doc.original_name}</span>
                      <span className="text-xs text-slate-400 font-mono">
                        {(doc.file_size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={docUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white border border-slate-700 px-3.5 py-2 rounded-xl hover:bg-slate-800 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Ko'rish</span>
                    </a>
                    <a
                      href={docUrl}
                      download={doc.original_name}
                      className="flex items-center gap-1.5 text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-3.5 py-2 rounded-xl transition-all shadow-md shadow-emerald-500/20"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Yuklab olish</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
