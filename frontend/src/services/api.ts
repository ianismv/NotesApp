import axios from 'axios';
import { Note, CreateNoteDto, UpdateNoteDto, Category, CreateCategoryDto } from '@/types/note';

const API_BASE_URL = 'http://localhost:5265/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Notes API
export const notesApi = {
  getAll: () => api.get<Note[]>('/Notes'),
  getById: (id: string) => api.get<Note>(`/Notes/${id}`),
  create: (note: CreateNoteDto) => api.post<Note>('/Notes', note),
  update: (id: string, note: UpdateNoteDto) => api.put<Note>(`/Notes/${id}`, note),
  delete: (id: string) => api.delete(`/Notes/${id}`),
  toggleArchive: (id: string) => api.patch<Note>(`/Notes/${id}/archive`),
  addCategory: (noteId: string, categoryId: string) => 
    api.post(`/Notes/${noteId}/categories/${categoryId}`),
  removeCategory: (noteId: string, categoryId: string) => 
    api.delete(`/Notes/${noteId}/categories/${categoryId}`),
};

// Categories API
export const categoriesApi = {
  getAll: () => api.get<Category[]>('/Categories'),
  create: (category: CreateCategoryDto) => api.post<Category>('/Categories', category),
  delete: (id: string) => api.delete(`/Categories/${id}`),
};
