// ── Enhanced File Attachment Extension ─────────────────────────────────────
import { Node, mergeAttributes } from '@tiptap/core';
import { getFileIcon } from '../services/uploadService';

export interface FileAttachmentOptions {
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    fileAttachment: {
      setFileAttachment: (options: {
        src: string;
        filename: string;
        size?: string;
        mime?: string;
      }) => ReturnType;
    };
  }
}

export const CustomFile = Node.create<FileAttachmentOptions>({
  name: 'fileAttachment',
  group: 'block',
  selectable: true,
  draggable: true,
  atom: true,

  addOptions() {
    return { HTMLAttributes: {} };
  },

  addAttributes() {
    return {
      src: { default: null },
      filename: { default: 'Fayl' },
      size: { default: '' },
      mime: { default: '' },
    };
  },

  parseHTML() {
    return [{ tag: 'a[data-file-attachment]' }];
  },

  renderHTML({ HTMLAttributes }) {
    const { src, filename, size, mime } = HTMLAttributes;
    const icon = getFileIcon(mime || '', filename || '');
    const ext = (filename || '').split('.').pop()?.toUpperCase() || 'FILE';

    return [
      'div',
      { class: 'file-attachment-wrapper my-3' },
      [
        'a',
        mergeAttributes({
          href: src,
          target: '_blank',
          rel: 'noopener noreferrer',
          download: filename,
          'data-file-attachment': 'true',
          class: 'flex items-center gap-3 p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60 hover:border-teal-500/50 transition-all no-underline text-slate-200 shadow-md group',
        }),
        [
          'div',
          { class: 'flex-shrink-0 w-11 h-11 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-xl' },
          icon,
        ],
        [
          'div',
          { class: 'flex-1 min-w-0' },
          ['div', { class: 'font-semibold text-slate-100 truncate text-sm' }, filename || 'Fayl'],
          ['div', { class: 'text-xs text-slate-400 mt-0.5 flex items-center gap-2' },
            ['span', { class: 'px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 font-mono uppercase text-[10px]' }, ext],
            size ? ['span', {}, size] : ['span', {}],
          ],
        ],
        [
          'div',
          { class: 'flex-shrink-0 px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold shadow-sm group-hover:bg-teal-500 transition-colors' },
          '⬇ Yuklash',
        ],
      ],
    ];
  },

  addCommands() {
    return {
      setFileAttachment: (options) => ({ commands }) =>
        commands.insertContent({ type: this.name, attrs: options }),
    };
  },
});
