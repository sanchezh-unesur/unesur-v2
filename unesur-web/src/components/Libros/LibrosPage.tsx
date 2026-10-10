import { useEffect, useMemo, useState } from 'react';
import BookCard from './BookCard';
import BookDetailModal from './BookDetailModal';
import EmptyState from './EmptyState';
import LibrosHeader from './LibrosHeader';
import LibrosSortBar from './LibrosSortBar';
import LibrosToolbar from './LibrosToolbar';
import PaginationControls from './PaginationControls';
import { useLibrosFilter } from './librosFilterContext';
import { SAMPLE_BOOKS } from './sampleData';
import { Book, BookCategory, SortKey } from './types';

const ITEMS_PER_PAGE = 20;

interface LibrosPageProps {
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

const LibrosPage = ({
  books: externalBooks,
  itemsPerPage = ITEMS_PER_PAGE,
}: LibrosPageProps) => {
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

  return (
    <div className="flex-1 flex flex-col overflow-y-auto grid-pattern relative">
      <LibrosHeader
        title="Biblioteca Digital"
        subtitle="Repositorio de libros, publicaciones académicas y material editorial del Fondo Editorial UNESUR."
        breadcrumbs={[
          { label: 'Universidad', href: '#' },
          { label: 'Fondo Editorial', href: '#' },
          { label: 'Libros' },
        ]}
      />

      <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
        <div className="space-y-6">
          <div className="md:hidden bg-white border border-slate-200 p-4">
            <label
              htmlFor="libros-category-select"
              className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2 mb-3"
            >
              <span className="w-5 h-0.5 bg-primary" aria-hidden="true" />
              Categoría
            </label>
            <select
              id="libros-category-select"
              aria-label="Categoría"
              value={selectedCategoryId}
              onChange={(e) => selectCategory(e.target.value)}
              className="w-full bg-white border border-slate-200 px-4 py-3 text-sm font-medium text-slate-900 focus:border-primary focus:ring-2 focus:ring-primary/40 outline-none transition-all"
            >
              {categories.map((cat) =>
                cat.children && cat.children.length > 0 ? (
                  <optgroup key={cat.id} label={cat.name}>
                    <option value={cat.id}>{cat.name}</option>
                    {cat.children.map((child) => (
                      <option key={child.id} value={child.id}>
                        {child.name}
                      </option>
                    ))}
                  </optgroup>
                ) : (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                )
              )}
            </select>
          </div>

          <LibrosToolbar
            search={search}
            onSearchChange={(v) => {
              setSearch(v);
              setCurrentPage(1);
            }}
            onClearSearch={() => {
              setSearch('');
              setCurrentPage(1);
            }}
            totalResults={sorted.length}
            onNavigateUp={selectedCategoryId === 'all' ? undefined : () => selectCategory('all')}
          />

          <div className="flex flex-col gap-3">
            <LibrosSortBar
              value={sortKey}
              onChange={setSortKey}
              totalDownloads={totalDownloads}
            />

            {selectedCategoryName && selectedCategoryId !== 'all' && (
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                Filtrando por: <span className="text-primary">{selectedCategoryName}</span>
              </p>
            )}
          </div>

          {paginated.length > 0 ? (
            <div className="space-y-4">
              {paginated.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onViewDetails={setSelectedBook}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon="menu_book"
              title="No se encontraron documentos"
              description="Intente con otro término de búsqueda o cambie de categoría."
            />
          )}

          {sorted.length > 0 && (
            <div className="flex flex-col items-center gap-3 pt-4">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                Página <span className="text-primary">{safePage}</span> de <span className="text-primary">{totalPages}</span>
              </p>
              <PaginationControls
                currentPage={safePage}
                totalPages={totalPages}
                onChange={setCurrentPage}
              />
            </div>
          )}
        </div>
      </div>

      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          categoryName={findCategoryName(categories, selectedBook.categoryId)}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
};

export default LibrosPage;