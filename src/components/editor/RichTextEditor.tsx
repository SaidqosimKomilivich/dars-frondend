// ── Professional Rich Text Editor ───────────────────────────────────────────
import React, { useState, useEffect, useCallback } from 'react';
import { EditorContent } from '@tiptap/react';
import { EditorToolbar } from './EditorToolbar';
import { useRichEditor } from './hooks/useEditor';
import { AlertCircle, CheckCircle2, FileText } from 'lucide-react';

interface RichTextEditorProps {
  content: string;
  onChange: (html: string) => void;
  placeholder?: string;
  minHeight?: string;
  maxHeight?: string;
  showStats?: boolean;
  onError?: (msg: string) => void;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({
  content,
  onChange,
  placeholder = 'Mavzu kontentini shu yerga yozing...',
  minHeight = '420px',
  maxHeight = '700px',
  showStats = true,
  onError,
}) => {
  const [error, setError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  const handleChange = useCallback((html: string) => {
    onChange(html);
    setIsDirty(true);
  }, [onChange]);

  const handleError = (msg: string) => {
    setError(msg);
    onError?.(msg);
    setTimeout(() => setError(null), 5000);
  };

  const { editor, wordCount, charCount } = useRichEditor({
    content,
    placeholder,
    onChange: handleChange,
  });

  // Sync external content changes (e.g. when loading an existing topic)
  // Guard: editor may exist but schema not yet fully initialized (TipTap v3 timing)
  useEffect(() => {
    if (!editor || editor.isDestroyed) return;
    try {
      const current = editor.getHTML();
      if (content !== current && !isDirty) {
        editor.commands.setContent(content);
      }
    } catch {
      // Schema not ready yet — skip this cycle, will retry on next content change
    }
  }, [content, editor, isDirty]);

  const isEmpty = editor ? editor.isEmpty : true;

  return (
    <div className="rich-text-editor-container flex flex-col rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950/70 shadow-2xl focus-within:border-teal-500/60 transition-all duration-200">
      {/* Toolbar */}
      <EditorToolbar editor={editor} onError={handleError} />

      {/* Upload error */}
      {error && (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 border-b border-red-500/20 text-red-400 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Editor Content Area */}
      <div
        className="editor-content-area flex-1 overflow-y-auto text-slate-200 relative"
        style={{ minHeight, maxHeight }}
      >
        <EditorContent
          editor={editor}
          className="h-full"
        />
        {isEmpty && (
          <div className="absolute top-4 left-4 text-slate-600 text-sm pointer-events-none select-none">
            {/* Placeholder is handled by TipTap extension */}
          </div>
        )}
      </div>

      {/* Status Bar */}
      {showStats && (
        <div className="flex items-center justify-between px-4 py-2 bg-slate-900/80 border-t border-slate-800 text-[11px] text-slate-500 select-none">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5">
              <FileText className="w-3 h-3" />
              {wordCount} so'z
            </span>
            <span>{charCount} belgi</span>
          </div>
          <div className="flex items-center gap-2">
            {!isEmpty && (
              <span className="flex items-center gap-1 text-emerald-500">
                <CheckCircle2 className="w-3 h-3" />
                Kontent mavjud
              </span>
            )}
            {isEmpty && (
              <span className="text-slate-600 italic">Bo'sh (kontent yo'q)</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
