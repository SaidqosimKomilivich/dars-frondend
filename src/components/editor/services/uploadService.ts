// ── Upload Service ──────────────────────────────────────────────────────────
// All uploads go through the API — NO Base64 ever used.

import { uploadMedia } from '../../../services/api';
import { UploadedMedia } from '../types/editor';

export const uploadImage = async (file: File): Promise<UploadedMedia> => {
  const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
  if (!allowed.includes(file.type)) throw new Error('Faqat rasm fayllar qabul qilinadi (JPEG, PNG, WEBP, GIF)');
  return uploadMedia(file);
};

export const uploadVideo = async (file: File): Promise<UploadedMedia> => {
  const allowed = ['video/mp4', 'video/webm', 'video/ogg', 'video/avi', 'video/quicktime'];
  if (!allowed.includes(file.type)) throw new Error('Faqat video fayllar qabul qilinadi (MP4, WEBM, OGG)');
  return uploadMedia(file);
};

export const uploadFile = async (file: File): Promise<UploadedMedia> => {
  return uploadMedia(file);
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const getFileIcon = (mime: string, filename: string): string => {
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  if (mime.startsWith('image/')) return '🖼️';
  if (mime.startsWith('video/')) return '🎬';
  if (mime.startsWith('audio/')) return '🎵';
  if (mime === 'application/pdf' || ext === 'pdf') return '📄';
  if (['doc', 'docx'].includes(ext)) return '📝';
  if (['xls', 'xlsx'].includes(ext)) return '📊';
  if (['ppt', 'pptx'].includes(ext)) return '📈';
  if (['zip', 'rar', '7z'].includes(ext)) return '🗜️';
  return '📎';
};
