export interface Category {
  id: string;
  title: string;
  slug: string;
  description?: string;
  icon?: string;
  display_order: number;
  created_at: string;
}

export interface Topic {
  id: string;
  category_id?: string;
  title: string;
  slug: string;
  content_html: string;
  summary?: string;
  views_count: number;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface MediaFile {
  id: string;
  original_name: string;
  stored_name: string;
  file_path: string;
  mime_type: string;
  file_size: number;
  file_type: 'IMAGE' | 'VIDEO' | 'DOCUMENT' | 'OTHER';
  uploaded_at: string;
}

export interface TopicWithMedia {
  id: string;
  category_id?: string;
  title: string;
  slug: string;
  content_html: string;
  summary?: string;
  views_count: number;
  is_published: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
  category_name?: string;
  media_files: MediaFile[];
  prev_topic?: { id: string; title: string; slug: string } | null;
  next_topic?: { id: string; title: string; slug: string } | null;
}


export interface User {
  id: string;
  username: string;
  full_name: String;
  role: 'ADMIN';
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
