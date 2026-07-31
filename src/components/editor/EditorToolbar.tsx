import React, { useState } from 'react';
import { Editor } from '@tiptap/react';
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, Code, Highlighter,
  Heading1, Heading2, Heading3, List, ListOrdered, ListChecks,
  Quote, Minus, Link as LinkIcon, Link2Off,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Image as ImageIcon, Video as VideoIcon, FileUp,
  Table as TableIcon, Undo, Redo, Loader2,
  Type, ChevronDown, RowsIcon, Columns3, Trash2,
  Indent, Outdent, Maximize2, Sliders, Check,
} from 'lucide-react';
import { useUpload } from './hooks/useUpload';

interface EditorToolbarProps {
  editor: Editor | null;
  onError?: (msg: string) => void;
}

const Divider = () => <div className="w-px h-5 bg-slate-700/80 mx-0.5 flex-shrink-0" />;

const ToolBtn: React.FC<{
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  title?: string;
  children: React.ReactNode;
  color?: 'default' | 'green' | 'purple' | 'blue' | 'amber';
}> = ({ onClick, active, disabled, title, children, color = 'default' }) => {
  const colorMap = {
    default: active ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40' : 'text-slate-400 hover:bg-slate-800 hover:text-white',
    green: 'text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30',
    purple: 'text-purple-400 hover:bg-purple-500/20 border border-purple-500/30',
    blue: 'text-blue-400 hover:bg-blue-500/20 border border-blue-500/30',
    amber: 'text-amber-400 hover:bg-amber-500/20 border border-amber-500/30',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-1.5 rounded-lg transition-all flex items-center gap-1 text-[11px] font-medium flex-shrink-0 disabled:opacity-30 disabled:cursor-not-allowed ${colorMap[color]}`}
    >
      {children}
    </button>
  );
};

const HeadingDropdown: React.FC<{ editor: Editor }> = ({ editor }) => {
  const [open, setOpen] = useState(false);
  const levels = [
    { level: 1, label: 'H1 — Asosiy sarlavha', cls: 'text-xl font-black' },
    { level: 2, label: "H2 — Bo'lim sarlavhasi", cls: 'text-lg font-bold' },
    { level: 3, label: 'H3 — Kichik sarlavha', cls: 'text-base font-semibold' },
    { level: 4, label: 'H4', cls: 'text-sm font-semibold' },
    { level: 5, label: 'H5', cls: 'text-xs font-semibold' },
    { level: 6, label: 'H6', cls: 'text-xs font-medium' },
  ];
  const current = levels.find(l => editor.isActive('heading', { level: l.level }));

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(p => !p)}
        className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-slate-300 hover:bg-slate-800 transition-all text-[11px] font-semibold border border-slate-700/50 min-w-[80px]"
      >
        <Type className="w-3.5 h-3.5 text-slate-400" />
        <span className="flex-1 text-left">{current ? `H${current.level}` : 'Metin'}</span>
        <ChevronDown className="w-3 h-3 text-slate-500" />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden min-w-[200px]"
          onMouseLeave={() => setOpen(false)}>
          <button
            type="button"
            onClick={() => { editor.chain().focus().setParagraph().run(); setOpen(false); }}
            className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-800 text-slate-300 transition-colors ${!editor.isActive('heading') ? 'text-teal-400 bg-slate-800/50' : ''}`}
          >
            ¶ Oddiy matn (Paragraph)
          </button>
          {levels.map(l => (
            <button
              key={l.level}
              type="button"
              onClick={() => { editor.chain().focus().toggleHeading({ level: l.level as any }).run(); setOpen(false); }}
              className={`w-full text-left px-4 py-2.5 hover:bg-slate-800 transition-colors ${editor.isActive('heading', { level: l.level }) ? 'text-teal-400 bg-slate-800/50' : 'text-slate-300'} ${l.cls}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const TableMenu: React.FC<{ editor: Editor }> = ({ editor }) => {
  const [open, setOpen] = useState(false);
  const inTable = editor.isActive('table');

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(p => !p)}
        className={`flex items-center gap-1 p-1.5 rounded-lg text-[11px] font-medium transition-all border ${
          inTable ? 'bg-amber-600/20 text-amber-300 border-amber-500/40' : 'text-amber-400 hover:bg-amber-500/20 border-amber-500/30'
        }`}
        title="Jadval amallar"
      >
        <TableIcon className="w-4 h-4" />
        <span>Jadval</span>
        <ChevronDown className="w-3 h-3 opacity-60" />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-50 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden min-w-[200px]"
          onMouseLeave={() => setOpen(false)}>
          <div className="px-3 py-2 text-[10px] text-slate-500 uppercase tracking-wider font-bold border-b border-slate-800">Jadval kiritish</div>
          {[
            { label: '3×3 jadval', action: () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run() },
            { label: '4×4 jadval', action: () => editor.chain().focus().insertTable({ rows: 4, cols: 4, withHeaderRow: true }).run() },
            { label: '5×5 jadval', action: () => editor.chain().focus().insertTable({ rows: 5, cols: 5, withHeaderRow: true }).run() },
          ].map(({ label, action }) => (
            <button key={label} type="button" onClick={() => { action(); setOpen(false); }}
              className="w-full text-left px-4 py-2 text-sm hover:bg-slate-800 text-slate-300 transition-colors flex items-center gap-2">
              <TableIcon className="w-3.5 h-3.5 text-amber-400" />{label}
            </button>
          ))}

          {inTable && (
            <>
              <div className="border-t border-slate-800 mt-1 px-3 py-2 text-[10px] text-slate-500 uppercase tracking-wider font-bold">Jadval amallar</div>
              {[
                { label: 'Qator qo\'shish (ustida)', action: () => editor.chain().focus().addRowBefore().run(), icon: <RowsIcon className="w-3.5 h-3.5" /> },
                { label: 'Qator qo\'shish (ostida)', action: () => editor.chain().focus().addRowAfter().run(), icon: <RowsIcon className="w-3.5 h-3.5" /> },
                { label: 'Ustun qo\'shish (chapida)', action: () => editor.chain().focus().addColumnBefore().run(), icon: <Columns3 className="w-3.5 h-3.5" /> },
                { label: 'Ustun qo\'shish (o\'ngida)', action: () => editor.chain().focus().addColumnAfter().run(), icon: <Columns3 className="w-3.5 h-3.5" /> },
                { label: 'Qatorni o\'chirish', action: () => editor.chain().focus().deleteRow().run(), icon: <Trash2 className="w-3.5 h-3.5 text-red-400" /> },
                { label: 'Ustunni o\'chirish', action: () => editor.chain().focus().deleteColumn().run(), icon: <Trash2 className="w-3.5 h-3.5 text-red-400" /> },
                { label: 'Katakchalarni birlashtirish', action: () => editor.chain().focus().mergeCells().run(), icon: <Columns3 className="w-3.5 h-3.5 text-blue-400" /> },
                { label: 'Katakchani ajratish', action: () => editor.chain().focus().splitCell().run(), icon: <Columns3 className="w-3.5 h-3.5 text-blue-400" /> },
                { label: 'Jadvalni o\'chirish', action: () => editor.chain().focus().deleteTable().run(), icon: <Trash2 className="w-3.5 h-3.5 text-red-500" /> },
              ].map(({ label, action, icon }) => (
                <button key={label} type="button" onClick={() => { action(); setOpen(false); }}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-slate-800 text-slate-300 transition-colors flex items-center gap-2">
                  {icon}{label}
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
};

// ── Media Resizer Toolbar Section (Rasm va Video O'lchamini O'zgartirish) ───
const MediaResizeControls: React.FC<{ editor: Editor }> = ({ editor }) => {
  const isImage = editor.isActive('image');
  const isVideo = editor.isActive('video');

  const attrs = isImage
    ? editor.getAttributes('image')
    : isVideo
    ? editor.getAttributes('video')
    : null;

  const [customWidth, setCustomWidth] = useState(attrs?.width || '');
  const [customHeight, setCustomHeight] = useState(attrs?.height || '');

  if (!isImage && !isVideo) return null;

  const applySize = (w?: string, h?: string) => {
    const widthVal = w !== undefined ? w : customWidth;
    const heightVal = h !== undefined ? h : customHeight;

    if (isImage) {
      editor.chain().focus().setImageSize({
        width: widthVal || '100%',
        height: heightVal || 'auto',
      }).run();
    } else if (isVideo) {
      editor.chain().focus().setVideoSize({
        width: widthVal || '100%',
        height: heightVal || 'auto',
      }).run();
    }
  };

  const applyAlign = (align: 'left' | 'center' | 'right' | 'full') => {
    if (isImage) {
      editor.chain().focus().setImageAlign(align).run();
    } else if (isVideo) {
      editor.chain().focus().setVideoAlign(align).run();
    }
  };

  return (
    <div className="w-full flex flex-wrap items-center gap-2 px-3 py-1.5 bg-slate-950/90 border-t border-slate-800 text-xs text-slate-300 animate-fadeIn">
      <div className="flex items-center gap-1.5 text-teal-400 font-bold text-[11px]">
        <Sliders className="w-3.5 h-3.5" />
        <span>{isImage ? 'Rasm O\'lchami & Joylashuvi:' : 'Video O\'lchami & Joylashuvi:'}</span>
      </div>

      {/* Alignment */}
      <div className="flex items-center gap-0.5 bg-slate-900 rounded-lg p-0.5 border border-slate-800">
        <button type="button" onClick={() => applyAlign('left')} title="Chapga" className="p-1 rounded hover:bg-slate-800 text-slate-300">
          <AlignLeft className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => applyAlign('center')} title="Markazga" className="p-1 rounded hover:bg-slate-800 text-slate-300">
          <AlignCenter className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => applyAlign('right')} title="O'ngga" className="p-1 rounded hover:bg-slate-800 text-slate-300">
          <AlignRight className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => applyAlign('full')} title="To'liq Eni (Full Width)" className="p-1 rounded hover:bg-slate-800 text-slate-300">
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Presets */}
      <div className="flex items-center gap-1">
        {['25%', '50%', '75%', '100%'].map(preset => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              setCustomWidth(preset);
              setCustomHeight('auto');
              applySize(preset, 'auto');
            }}
            className="px-2 py-0.5 rounded bg-slate-800 hover:bg-teal-500/20 hover:text-teal-400 border border-slate-700 text-[10px] font-mono font-bold transition-all"
          >
            {preset}
          </button>
        ))}
      </div>

      {/* Custom Width & Height Inputs */}
      <div className="flex items-center gap-1.5 ml-auto">
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-slate-500 font-semibold">Eni:</span>
          <input
            type="text"
            value={customWidth}
            onChange={e => setCustomWidth(e.target.value)}
            placeholder="e.g. 400px / 50%"
            className="w-24 bg-slate-900 border border-slate-700 rounded px-2 py-0.5 text-[11px] text-white focus:outline-none focus:border-teal-500 font-mono"
          />
        </div>

        <div className="flex items-center gap-1">
          <span className="text-[10px] text-slate-500 font-semibold">Bo'yi:</span>
          <input
            type="text"
            value={customHeight}
            onChange={e => setCustomHeight(e.target.value)}
            placeholder="e.g. 300px / auto"
            className="w-24 bg-slate-900 border border-slate-700 rounded px-2 py-0.5 text-[11px] text-white focus:outline-none focus:border-teal-500 font-mono"
          />
        </div>

        <button
          type="button"
          onClick={() => applySize()}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-[10px] transition-all shadow-sm"
          title="O'lchamni qo'llash"
        >
          <Check className="w-3 h-3" />
          <span>Saqlash</span>
        </button>
      </div>
    </div>
  );
};

export const EditorToolbar: React.FC<EditorToolbarProps> = ({ editor, onError }) => {
  const upload = useUpload({ editor, onError });

  if (!editor) return null;

  const setLink = () => {
    const prev = editor.getAttributes('link').href;
    const url = window.prompt('Havola URL manzilini kiriting:', prev || 'https://');
    if (url === null) return;
    if (!url) { editor.chain().focus().extendMarkRange('link').unsetLink().run(); return; }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url, target: '_blank' }).run();
  };

  return (
    <div className="editor-toolbar flex flex-col bg-slate-900/95 border-b border-slate-700/70 rounded-t-xl sticky top-0 z-20 backdrop-blur-md shadow-sm">
      <div className="flex flex-wrap items-center gap-0.5 p-2">
        {/* Hidden file inputs */}
        <input ref={upload.imageRef} type="file" className="hidden" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" onChange={upload.handleImageUpload} />
        <input ref={upload.videoRef} type="file" className="hidden" accept="video/mp4,video/webm,video/ogg" onChange={upload.handleVideoUpload} />
        <input ref={upload.fileRef} type="file" className="hidden" onChange={upload.handleFileUpload} />

        {/* Heading Dropdown */}
        <HeadingDropdown editor={editor} />

        <Divider />

        {/* Text Formatting */}
        <ToolBtn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive('bold')} title="Qalin (Ctrl+B)">
          <Bold className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive('italic')} title="Yotiq (Ctrl+I)">
          <Italic className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive('underline')} title="Tagiga chiziq (Ctrl+U)">
          <UnderlineIcon className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive('strike')} title="O'chirilgan matn">
          <Strikethrough className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive('code')} title="Inline kod">
          <Code className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleHighlight({ color: '#2dd4bf33' }).run()} active={editor.isActive('highlight')} title="Ajratib ko'rsatish">
          <Highlighter className="w-4 h-4" />
        </ToolBtn>

        <Divider />

        {/* Alignment */}
        <ToolBtn onClick={() => editor.chain().focus().setTextAlign('left').run()} active={editor.isActive({ textAlign: 'left' })} title="Chapga">
          <AlignLeft className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().setTextAlign('center').run()} active={editor.isActive({ textAlign: 'center' })} title="Markazga">
          <AlignCenter className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().setTextAlign('right').run()} active={editor.isActive({ textAlign: 'right' })} title="O'ngga">
          <AlignRight className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().setTextAlign('justify').run()} active={editor.isActive({ textAlign: 'justify' })} title="Tekislash">
          <AlignJustify className="w-4 h-4" />
        </ToolBtn>

        <Divider />

        {/* Lists */}
        <ToolBtn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive('bulletList')} title="Belgilanmagan ro'yxat">
          <List className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive('orderedList')} title="Raqamli ro'yxat">
          <ListOrdered className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleTaskList().run()} active={editor.isActive('taskList')} title="Vazifalar ro'yxati">
          <ListChecks className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive('blockquote')} title="Iqtibos">
          <Quote className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().toggleCodeBlock().run()} active={editor.isActive('codeBlock')} title="Kod bloki">
          <Code className="w-4 h-4" />
          <span className="text-[10px]">Blok</span>
        </ToolBtn>

        <Divider />

        {/* Indent/Outdent */}
        <ToolBtn onClick={() => editor.chain().focus().sinkListItem('listItem').run()} title="Ichkariga (Tab)" disabled={!editor.can().sinkListItem('listItem')}>
          <Indent className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().liftListItem('listItem').run()} title="Tashqariga (Shift+Tab)" disabled={!editor.can().liftListItem('listItem')}>
          <Outdent className="w-4 h-4" />
        </ToolBtn>

        <Divider />

        {/* Link */}
        <ToolBtn onClick={setLink} active={editor.isActive('link')} title="Havola qo'shish / tahrirlash (Ctrl+K)">
          <LinkIcon className="w-4 h-4" />
        </ToolBtn>
        {editor.isActive('link') && (
          <ToolBtn onClick={() => editor.chain().focus().unsetLink().run()} title="Havolani olib tashlash">
            <Link2Off className="w-4 h-4" />
          </ToolBtn>
        )}

        <Divider />

        {/* Horizontal rule */}
        <ToolBtn onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Gorizontal chiziq">
          <Minus className="w-4 h-4" />
        </ToolBtn>

        <Divider />

        {/* Media Uploads */}
        <button type="button" onClick={upload.triggerImage} disabled={upload.uploading}
          className="flex items-center gap-1 p-1.5 rounded-lg text-emerald-400 hover:bg-emerald-500/20 transition-all border border-emerald-500/30 text-[11px] font-medium disabled:opacity-50"
          title="Rasm yuklash">
          {upload.uploading && upload.uploadType === 'image' ? <Loader2 className="w-4 h-4 animate-spin" /> : <ImageIcon className="w-4 h-4" />}
          <span>Rasm</span>
        </button>

        <button type="button" onClick={upload.triggerVideo} disabled={upload.uploading}
          className="flex items-center gap-1 p-1.5 rounded-lg text-purple-400 hover:bg-purple-500/20 transition-all border border-purple-500/30 text-[11px] font-medium disabled:opacity-50"
          title="Video yuklash">
          {upload.uploading && upload.uploadType === 'video' ? <Loader2 className="w-4 h-4 animate-spin" /> : <VideoIcon className="w-4 h-4" />}
          <span>Video</span>
        </button>

        <button type="button" onClick={upload.triggerFile} disabled={upload.uploading}
          className="flex items-center gap-1 p-1.5 rounded-lg text-blue-400 hover:bg-blue-500/20 transition-all border border-blue-500/30 text-[11px] font-medium disabled:opacity-50"
          title="Fayl qo'shish">
          {upload.uploading && upload.uploadType === 'file' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
          <span>Fayl</span>
        </button>

        <Divider />

        {/* Table */}
        <TableMenu editor={editor} />

        <Divider />

        {/* Undo / Redo */}
        <ToolBtn onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Orqaga (Ctrl+Z)">
          <Undo className="w-4 h-4" />
        </ToolBtn>
        <ToolBtn onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Oldinga (Ctrl+Y)">
          <Redo className="w-4 h-4" />
        </ToolBtn>
      </div>

      {/* Dynamic Contextual Media Resize Panel when an Image or Video is selected */}
      <MediaResizeControls editor={editor} />
    </div>
  );
};
