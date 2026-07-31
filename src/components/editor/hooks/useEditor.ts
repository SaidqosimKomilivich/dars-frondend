// ── useEditor hook — initializes TipTap with all extensions ────────────────
import { useEditor as useTipTapEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import TextAlign from '@tiptap/extension-text-align';
import Highlight from '@tiptap/extension-highlight';
import Underline from '@tiptap/extension-underline';
import { TextStyle } from '@tiptap/extension-text-style';
import { Color } from '@tiptap/extension-color';
import TaskList from '@tiptap/extension-task-list';
import TaskItem from '@tiptap/extension-task-item';
import Link from '@tiptap/extension-link';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import CharacterCount from '@tiptap/extension-character-count';
import { CustomImage } from '../extensions/CustomImage';
import { CustomVideo } from '../extensions/CustomVideo';
import { CustomFile } from '../extensions/CustomFile';

interface UseEditorOptions {
  content: string;
  placeholder?: string;
  onChange?: (html: string) => void;
  editable?: boolean;
}

export const useRichEditor = ({
  content,
  placeholder = 'Mavzu kontentini shu yerga yozing...',
  onChange,
  editable = true,
}: UseEditorOptions) => {
  const editor = useTipTapEditor({
    editable,
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4, 5, 6] },
        // Disable extensions we add separately to avoid duplicates:
        link: false,
        underline: false,
        codeBlock: {
          HTMLAttributes: {
            class: 'code-block bg-slate-950 border border-slate-700 rounded-xl p-4 my-3 overflow-x-auto font-mono text-sm text-emerald-300',
          },
        },
        blockquote: {
          HTMLAttributes: {
            class: 'blockquote border-l-4 border-teal-500 pl-4 my-4 text-slate-300 italic bg-slate-900/60 py-3 pr-4 rounded-r-xl',
          },
        },
        bulletList: {
          HTMLAttributes: { class: 'list-disc pl-5 my-3 space-y-1' },
        },
        orderedList: {
          HTMLAttributes: { class: 'list-decimal pl-5 my-3 space-y-1' },
        },
        horizontalRule: {
          HTMLAttributes: { class: 'border-slate-700 my-6' },
        },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Highlight.configure({
        multicolor: true,
        HTMLAttributes: { class: 'rounded px-0.5' },
      }),
      Underline,
      TextStyle,
      Color,
      TaskList.configure({
        HTMLAttributes: { class: 'task-list pl-2 my-3 space-y-1.5' },
      }),
      TaskItem.configure({
        nested: true,
        HTMLAttributes: { class: 'flex items-start gap-2' },
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: {
          class: 'text-teal-400 underline decoration-teal-500/40 hover:text-teal-300 font-medium cursor-pointer',
          rel: 'noopener noreferrer',
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: 'editor-table w-full border-collapse my-4 rounded-xl overflow-hidden border border-slate-700',
        },
      }),
      TableRow.configure({
        HTMLAttributes: { class: 'hover:bg-slate-800/30 transition-colors' },
      }),
      TableHeader.configure({
        HTMLAttributes: {
          class: 'bg-slate-800 text-slate-200 font-bold p-3 border border-slate-700 text-left text-sm',
        },
      }),
      TableCell.configure({
        HTMLAttributes: { class: 'p-3 border border-slate-700/80 text-slate-300 text-sm' },
      }),
      Placeholder.configure({ placeholder }),
      CharacterCount,
      CustomImage,
      CustomVideo,
      CustomFile,
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());
    },
  });

  const wordCount = editor?.storage.characterCount?.words() ?? 0;
  const charCount = editor?.storage.characterCount?.characters() ?? 0;

  return { editor, wordCount, charCount };
};
