import BookCard from './BookCard';
import BookDetailModal from './BookDetailModal';
import EmptyState from './EmptyState';
import LibrosHeader from './LibrosHeader';
import LibrosSortBar from './LibrosSortBar';
import LibrosToolbar from './LibrosToolbar';
import PaginationControls from './PaginationControls';
import { useLibrosPage, type LibrosPageProps } from './useLibrosPage';

const LibrosPage = ({ books, itemsPerPage }: LibrosPageProps) => {
  const {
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
    totalResults,
    handleSearchChange,
    handleClearSearch,
    handleNavigateUp,
    openBookDetails,
    closeBookDetails,
    changePage,
  } = useLibrosPage({ books, itemsPerPage });

  return (
    <div className="flex-1 flex flex-col grid-pattern relative">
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
            onSearchChange={handleSearchChange}
            onClearSearch={handleClearSearch}
            totalResults={totalResults}
            onNavigateUp={handleNavigateUp}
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
                  onViewDetails={openBookDetails}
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

          {totalResults > 0 && (
            <div className="flex flex-col items-center gap-3 pt-4">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                Página <span className="text-primary">{safePage}</span> de <span className="text-primary">{totalPages}</span>
              </p>
              <PaginationControls
                currentPage={safePage}
                totalPages={totalPages}
                onChange={changePage}
              />
            </div>
          )}
        </div>
      </div>

      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          categoryName={selectedBookCategoryName}
          onClose={closeBookDetails}
        />
      )}
    </div>
  );
};

export default LibrosPage;
