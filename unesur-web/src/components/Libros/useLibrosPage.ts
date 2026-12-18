import { useEffect, useMemo, useState } from 'react';
import { useLibrosFilter } from './librosFilterContext';
import { SAMPLE_BOOKS } from './sampleData';
import type { Book, BookCategory, SortKey } from './types';

const ITEMS_PER_PAGE = 20;

export interface LibrosPageProps {
  books?: Book[];
  itemsPerPage?: number;
}

const findCategoryName = (categories: BookCategory[], id: string): string | undefined => {
  for (const c of categories) {
    if (c.id === id) return c.name;
    if (c.children) {
      const found = findCategoryName(c.children, id);
      if (found) return found;
    }
  }
  return undefined;
};

const isCategoryMatch = (bookCategoryId: string, selectedId: string): boolean => {
  if (selectedId === 'all') return true;
  if (selectedId === 'libros') return bookCategoryId === 'libros';
  if (selectedId === 'descargas') {
    return ['nuevo-ingreso', 'graduandos', 'pasantia', 'equivalencias', 'trabajo-grado'].includes(bookCategoryId);
  }
  if (selectedId === 'direccion-academica') {
    return ['libros', 'talento-humano'].includes(bookCategoryId);
  }
  if (selectedId === 'postgrado') {
    return ['tesis'].includes(bookCategoryId);
  }
  return bookCategoryId === selectedId;
};

export function useLibrosPage({
  books: externalBooks,
  itemsPerPage = ITEMS_PER_PAGE,
}: LibrosPageProps = {}) {
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const { categories, selectedCategoryId, selectCategory } = useLibrosFilter();

  const books = externalBooks ?? SAMPLE_BOOKS;

  useEffect(() => {
    setCurrentPage(1);
    setSearch('');
  }, [selectedCategoryId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return books.filter((b) => {
      const matchesCategory = isCategoryMatch(b.categoryId, selectedCategoryId);
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        b.title,
        b.description ?? '',
        b.authors?.join(' ') ?? '',
        b.isbn ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [books, search, selectedCategoryId]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    switch (sortKey) {
      case 'name':
        return arr.sort((a, b) => a.title.localeCompare(b.title, 'es'));
      case 'date':
        return arr.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      case 'hits':
        return arr.sort((a, b) => b.downloads - a.downloads);
      default:
        return arr;
    }
  }, [filtered, sortKey]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * itemsPerPage;
    return sorted.slice(start, start + itemsPerPage);
  }, [sorted, safePage, itemsPerPage]);

  const totalDownloads = useMemo(
    () => books.reduce((acc, b) => acc + b.downloads, 0),
    [books]
  );

  const selectedCategoryName = findCategoryName(categories, selectedCategoryId);
  const selectedBookCategoryName = selectedBook
    ? findCategoryName(categories, selectedBook.categoryId)
    : undefined;

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearch('');
    setCurrentPage(1);
  };

  const handleNavigateUp =
    selectedCategoryId === 'all' ? undefined : () => selectCategory('all');

  const openBookDetails = (book: Book) => setSelectedBook(book);
  const closeBookDetails = () => setSelectedBook(null);
  const changePage = (page: number) => setCurrentPage(page);

  return {
    books,
    search,
    sortKey,
    setSortKey,
    totalPages,
    safePage,
    paginated,
    selectedBook,
    selectedCategoryId,
    selectedCategoryName,
    selectedBookCategoryName,
    categories,
    selectCategory,
    totalDownloads,
    totalResults: sorted.length,
    handleSearchChange,
    handleClearSearch,
    handleNavigateUp,
    openBookDetails,
    closeBookDetails,
    changePage,
  };
}
