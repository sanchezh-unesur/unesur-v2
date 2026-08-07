import { Book } from './types';
import BookMetaInfo from './BookMetaInfo';
import BookRating from './BookRating';
import HotBadge from './HotBadge';

interface BookDetailModalProps {
  book: Book;
  categoryName?: string;
  onClose: () => void;
}

const BookDetailModal = ({ book, categoryName, onClose }: BookDetailModalProps) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        <div className="sticky top-0 bg-primary text-white px-8 py-6 z-10">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60 mb-2 flex items-center gap-2 flex-wrap">
                <span>Fondo Editorial</span>
                {categoryName && (
                  <>
                    <span className="text-white/30">/</span>
                    <span>{categoryName}</span>
                  </>
                )}
              </p>
              <h2
                id="book-modal-title"
                className="text-xl md:text-2xl font-black uppercase tracking-tight leading-tight"
              >
                {book.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
              aria-label="Cerrar"
            >
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>
          </div>
        </div>

        <div className="p-8 space-y-8">
          <div className="flex items-center gap-4 flex-wrap">
            {book.hot && <HotBadge />}
            <BookRating rating={book.rating} votes={book.votes} />
          </div>

          {book.description && (
            <section>
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
                Descripción
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {book.description}
              </p>
            </section>
          )}

          {book.authors && book.authors.length > 0 && (
            <section>
              <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
                Autores
              </h3>
              <ul className="space-y-2">
                {book.authors.map((author, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                    <span className="material-symbols-outlined text-secondary text-base mt-0.5 flex-shrink-0" aria-hidden="true">
                      person
                    </span>
                    {author}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-primary" aria-hidden="true" />
              Información del Documento
            </h3>
            <BookMetaInfo
              createdAt={book.createdAt}
              updatedAt={book.updatedAt}
              version={book.version}
              fileSizeBytes={book.fileSizeBytes}
              downloads={book.downloads}
            />
          </section>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-8 py-5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 text-slate-600 text-[10px] font-black uppercase tracking-[0.2em] hover:text-primary transition-colors"
          >
            Cerrar
          </button>
          <a
            href={book.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5 inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">download</span>
            Descargar Documento
          </a>
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;
