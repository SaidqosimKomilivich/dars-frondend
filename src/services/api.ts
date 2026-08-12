import axios from 'axios';
import { ApiResponse, Category, MediaFile, Topic, TopicWithMedia, User } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Public Endpoints
export const fetchPublicCategories = async (): Promise<Category[]> => {
  const res = await apiClient.get<ApiResponse<Category[]>>('/public/categories');
  return res.data.data;
};

export const fetchPublicTopics = async (categoryId?: string): Promise<Topic[]> => {
  const params = categoryId ? { category_id: categoryId } : {};
  const res = await apiClient.get<ApiResponse<Topic[]>>('/public/topics', { params });
  return res.data.data;
};

export const fetchPublicTopicBySlug = async (slug: string): Promise<TopicWithMedia> => {
  const res = await apiClient.get<ApiResponse<TopicWithMedia>>(`/public/topics/${slug}`);
  return res.data.data;
};

// Settings
export const fetchPublicSettings = async (): Promise<Record<string, any>> => {
  const res = await apiClient.get<ApiResponse<Record<string, any>>>('/public/settings');
  return res.data.data;
};

export const fetchAdminSettings = async (): Promise<Record<string, any>> => {
  const res = await apiClient.get<ApiResponse<Record<string, any>>>('/admin/settings');
  return res.data.data;
};

export const updateSettings = async (payload: {
  site_name?: string;
  maintenance_mode?: boolean;
  about_page?: any;
  contact_page?: any;
  social_links?: any;
  home_hero?: any;
  home_videos?: any;
  home_quizzes?: any;
  home_quotes?: any;
  home_latest_timeline?: any;
  home_roadmap?: any;
  home_stats?: any;
}) => {
  const res = await apiClient.post<ApiResponse<null>>('/admin/settings', payload);
  return res.data;
};

// Profile Credentials Update
export const updateCredentials = async (payload: {
  current_password: string;
  new_username?: string;
  new_password?: string;
}) => {
  const res = await apiClient.post<ApiResponse<{ username: string }>>('/admin/update-credentials', payload);
  return res.data.data;
};

// Admin Auth
export const adminLogin = async (username: string, password: string) => {
  const res = await apiClient.post<ApiResponse<{ access_token: string; user: any }>>('/auth/login', {
    username,
    password,
  });
  return res.data.data;
};

// Categories
export const createCategory = async (title: string, description?: string, icon?: string) => {
  const res = await apiClient.post<ApiResponse<Category>>('/admin/categories', {
    title,
    description,
    icon,
  });
  return res.data.data;
};

export const updateCategory = async (id: string, payload: { title?: string; description?: string; icon?: string }) => {
  const res = await apiClient.put<ApiResponse<Category>>(`/admin/categories/${id}`, payload);
  return res.data.data;
};

export const deleteCategory = async (id: string) => {
  const res = await apiClient.delete<ApiResponse<null>>(`/admin/categories/${id}`);
  return res.data;
};

// Topics
export const fetchAdminTopics = async (categoryId?: string): Promise<Topic[]> => {
  const params = categoryId ? { category_id: categoryId } : {};
  const res = await apiClient.get<ApiResponse<Topic[]>>('/admin/topics', { params });
  return res.data.data;
};

export const createTopic = async (payload: {
  title: string;
  category_id?: string;
  content_html: string;
  summary?: string;
}) => {
  const res = await apiClient.post<ApiResponse<Topic>>('/admin/topics', payload);
  return res.data.data;
};

export const updateTopic = async (id: string, payload: { title?: string; summary?: string; content_html?: string; is_published?: boolean }) => {
  const res = await apiClient.put<ApiResponse<Topic>>(`/admin/topics/${id}`, payload);
  return res.data.data;
};

export const toggleTopicPublish = async (id: string, is_published: boolean): Promise<Topic> => {
  const res = await apiClient.patch<ApiResponse<Topic>>(`/admin/topics/${id}/publish`, { is_published });
  return res.data.data;
};

export const deleteTopic = async (id: string) => {
  const res = await apiClient.delete<ApiResponse<null>>(`/admin/topics/${id}`);
  return res.data;
};

// Media
export const fetchMediaList = async (): Promise<MediaFile[]> => {
  const res = await apiClient.get<ApiResponse<MediaFile[]>>('/admin/media');
  return res.data.data;
};

export const deleteMediaFile = async (id: string) => {
  const res = await apiClient.delete<ApiResponse<null>>(`/admin/media/${id}`);
  return res.data;
};

export const uploadMedia = async (file: File): Promise<{ id?: string; public_url: string; original_name: string; stored_name?: string; media_type: string }> => {
  const formData = new FormData();
  formData.append('file', file);

  const res = await apiClient.post<ApiResponse<Array<{ id?: string; public_url: string; original_name: string; stored_name?: string; media_type: string }>>>(
    '/admin/upload',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  return res.data.data[0];
};




