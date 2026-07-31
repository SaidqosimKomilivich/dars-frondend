// ── Enhanced Image Extension — Block mode + ReactNodeView + renderHTML ─────
// renderHTML is REQUIRED alongside addNodeView for ProseMirror clipboard/undo/getHTML
import Image from '@tiptap/extension-image';
import { mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { ResizableImageNodeView } from '../nodeviews/ResizableImageNodeView';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    customImage: {
      setImageAlign: (align: 'left' | 'center' | 'right' | 'full') => ReturnType;
      setImageWidth: (width: string) => ReturnType;
      setImageSize: (options: { width?: string; height?: string }) => ReturnType;
    };
  }
}

export const CustomImage = Image.extend({
  draggable: true,

  addAttributes() {
    return {
      ...this.parent?.(),
      align: {
        default: 'center',
        parseHTML: el => el.getAttribute('data-align') || 'center',
        renderHTML: attrs => ({ 'data-align': attrs.align }),
      },
      width: {
        default: 'auto',
        parseHTML: el => el.getAttribute('width') || el.style.width || null,
        renderHTML: attrs => attrs.width && attrs.width !== 'auto' ? { width: attrs.width } : {},
      },
      height: {
        default: 'auto',
        parseHTML: el => el.getAttribute('height') || el.style.height || null,
        renderHTML: attrs => attrs.height && attrs.height !== 'auto' ? { height: attrs.height } : {},
      },
    };
  },

  // renderHTML MUST be defined — ProseMirror calls toDOM for clipboard/undo/getHTML
  renderHTML({ HTMLAttributes }) {
    const { align, width, height, src, alt, title } = HTMLAttributes;

    const floatStyle =
      align === 'left' ? 'float: left; margin-right: 12px; margin-bottom: 8px;' :
      align === 'right' ? 'float: right; margin-left: 12px; margin-bottom: 8px;' :
      align === 'full' ? 'display: block; width: 100%;' :
      'display: block; margin-left: auto; margin-right: auto;';

    const imgStyle = [
      floatStyle,
      width && width !== 'auto' ? `width: ${width};` : '',
      height && height !== 'auto' ? `height: ${height};` : '',
    ].filter(Boolean).join(' ');

    return [
      'img',
      mergeAttributes(
        {
          src: src || '',
          alt: alt || '',
          title: title || undefined,
          'data-align': align,
          loading: 'lazy',
          style: imgStyle,
          class: 'rounded-xl shadow-lg border border-slate-700/50 max-w-full object-cover',
        },
        width && width !== 'auto' ? { width } : {},
        height && height !== 'auto' ? { height } : {},
      ),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResizableImageNodeView);
  },

  addCommands() {
    return {
      ...this.parent?.(),
      setImageAlign: (align) => ({ commands }) =>
        commands.updateAttributes(this.name, { align }),
      setImageWidth: (width) => ({ commands }) =>
        commands.updateAttributes(this.name, { width }),
      setImageSize: (options) => ({ commands }) =>
        commands.updateAttributes(this.name, options),
    };
  },
});
