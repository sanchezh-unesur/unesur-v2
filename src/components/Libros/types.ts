export type SortKey = 'default' | 'name' | 'date' | 'hits';
export type FileType = 'pdf' | 'doc' | 'epub';

export interface BookCategory {
  id: string;
  name: string;
  count?: number;
  children?: BookCategory[];
}

export interface Book {
  id: number;
  title: string;
  slug: string;
  categoryId: string;
  description?: string;
  hot?: boolean;
  createdAt: string;
  updatedAt?: string;
  version?: string;
  fileSizeBytes: number;
  fileType: FileType;
  downloads: number;
  rating?: number;
  votes?: number;
  downloadUrl: string;
  previewUrl?: string;
  coverImageUrl?: string;
  authors?: string[];
  isbn?: string;
}

export interface BookFilters {
  search: string;
  categoryId?: string;
  sortKey: SortKey;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}
