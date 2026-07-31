// ── Enhanced Video Extension with Interactive Resizable NodeView ─────────────
import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { ResizableVideoNodeView } from '../nodeviews/ResizableVideoNodeView';

export interface VideoOptions {
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    customVideo: {
      setVideo: (options: {
        src: string;
        title?: string;
        controls?: boolean;
        autoplay?: boolean;
        loop?: boolean;
        muted?: boolean;
        poster?: string;
        align?: 'left' | 'center' | 'right' | 'full';
        width?: string;
        height?: string;
      }) => ReturnType;
      setVideoAlign: (align: 'left' | 'center' | 'right' | 'full') => ReturnType;
      setVideoSize: (options: { width?: string; height?: string }) => ReturnType;
    };
  }
}

export const CustomVideo = Node.create<VideoOptions>({
  name: 'video',
  group: 'block',
  inline: false,
  selectable: true,
  draggable: true,

  addOptions() {
    return { HTMLAttributes: {} };
  },

  addAttributes() {
    return {
      src: { default: null },
      title: { default: null },
      controls: { default: true },
      autoplay: { default: false },
      loop: { default: false },
      muted: { default: false },
      poster: { default: null },
      align: { default: 'center' },
      width: { default: '100%' },
      height: { default: 'auto' },
    };
  },

  // renderHTML is REQUIRED — ProseMirror calls toDOM for clipboard, undo, getHTML
  renderHTML({ HTMLAttributes }) {
    const { src, title, controls, autoplay, loop, muted, poster, width, align } = HTMLAttributes;
    const alignStyle =
      align === 'left' ? 'margin-right: auto;' :
      align === 'right' ? 'margin-left: auto;' :
      'margin-left: auto; margin-right: auto;';

    return [
      'div',
      { 'data-video-wrapper': 'true', style: `width: ${width || '100%'}; ${alignStyle}` },
      [
        'video',
        mergeAttributes({
          src: src || '',
          title: title || undefined,
          controls: controls ? '' : undefined,
          autoplay: autoplay ? '' : undefined,
          loop: loop ? '' : undefined,
          muted: muted ? '' : undefined,
          poster: poster || undefined,
          preload: 'metadata',
          style: 'width: 100%; height: auto; display: block;',
        }),
      ],
    ];
  },

  parseHTML() {
    return [
      { tag: 'div[data-video-wrapper]' },
      { tag: 'video[src]' },
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResizableVideoNodeView);
  },

  addCommands() {
    return {
      setVideo: (options) => ({ commands }) =>
        commands.insertContent({ type: this.name, attrs: options }),
      setVideoAlign: (align) => ({ commands }) =>
        commands.updateAttributes(this.name, { align }),
      setVideoSize: (options) => ({ commands }) =>
        commands.updateAttributes(this.name, options),
    };
  },
});
