// ── Editor Types ────────────────────────────────────────────────────────────

export type TextAlignment = 'left' | 'center' | 'right' | 'justify';
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type UploadType = 'image' | 'video' | 'file';

export interface UploadedMedia {
  public_url: string;
  filename?: string;
  size?: number;
  mime_type?: string;
}

export interface ImageNodeAttrs {
  src: string;
  alt?: string;
  title?: string;
  width?: string | null;
  height?: string | null;
  align?: 'left' | 'center' | 'right' | 'full';
}

export interface VideoNodeAttrs {
  src: string;
  title?: string;
  controls?: boolean;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  poster?: string;
  width?: string | null;
  align?: 'left' | 'center' | 'right' | 'full';
}

export interface FileNodeAttrs {
  src: string;
  filename: string;
  size?: string;
  mime?: string;
}

export interface EditorConfig {
  placeholder?: string;
  autofocus?: boolean;
  editable?: boolean;
  maxHeight?: string;
  showWordCount?: boolean;
  onUploadStart?: () => void;
  onUploadEnd?: () => void;
}

export interface ToolbarGroup {
  id: string;
  items: ToolbarItem[];
}

export interface ToolbarItem {
  id: string;
  label: string;
  icon?: string;
  action: () => void;
  isActive?: () => boolean;
  isDisabled?: () => boolean;
}
