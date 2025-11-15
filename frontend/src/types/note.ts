export interface Category {
  id: string;
  name: string;
  description: string | null;
  isActive: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  archived: boolean;
  categories: Category[];
  userId: string | null;
  createdAt: string;
  updatedAt: string;
  color?: string;
}

export interface CreateNoteDto {
  title: string;
  content: string;
  archived?: boolean;
}

export interface UpdateNoteDto {
  title?: string;
  content?: string;
  archived?: boolean;
}

export interface CreateCategoryDto {
  name: string;
  description?: string;
}
