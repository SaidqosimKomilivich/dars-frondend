// ── useUpload hook — handles all media uploads through API ──────────────────
import { useState, useRef } from 'react';
import { Editor } from '@tiptap/react';
import { uploadImage, uploadVideo, uploadFile, formatFileSize } from '../services/uploadService';
import { UploadType } from '../types/editor';

interface UseUploadOptions {
  editor: Editor | null;
  onError?: (msg: string) => void;
}

export const useUpload = ({ editor, onError }: UseUploadOptions) => {
  const [uploading, setUploading] = useState(false);
  const [uploadType, setUploadType] = useState<UploadType | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const imageRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleError = (msg: string) => {
    onError?.(msg);
    setUploading(false);
    setUploadType(null);
    setUploadProgress(0);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    try {
      setUploading(true);
      setUploadType('image');
      const res = await uploadImage(file);
      editor.chain().focus().setImage({
        src: res.public_url,
        alt: file.name.replace(/\.[^/.]+$/, ''),
        title: file.name,
      }).run();
    } catch (err: any) {
      handleError(err.message || 'Rasm yuklanmadi');
    } finally {
      setUploading(false);
      setUploadType(null);
      e.target.value = '';
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    try {
      setUploading(true);
      setUploadType('video');
      const res = await uploadVideo(file);
      editor.chain().focus().setVideo({
        src: res.public_url,
        title: file.name.replace(/\.[^/.]+$/, ''),
        controls: true,
        align: 'center',
      }).run();
    } catch (err: any) {
      handleError(err.message || 'Video yuklanmadi');
    } finally {
      setUploading(false);
      setUploadType(null);
      e.target.value = '';
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;
    try {
      setUploading(true);
      setUploadType('file');
      const res = await uploadFile(file);
      editor.chain().focus().setFileAttachment({
        src: res.public_url,
        filename: file.name,
        size: formatFileSize(file.size),
        mime: file.type,
      }).run();
    } catch (err: any) {
      handleError(err.message || 'Fayl yuklanmadi');
    } finally {
      setUploading(false);
      setUploadType(null);
      e.target.value = '';
    }
  };

  return {
    uploading,
    uploadType,
    uploadProgress,
    imageRef,
    videoRef,
    fileRef,
    handleImageUpload,
    handleVideoUpload,
    handleFileUpload,
    triggerImage: () => imageRef.current?.click(),
    triggerVideo: () => videoRef.current?.click(),
    triggerFile: () => fileRef.current?.click(),
  };
};
