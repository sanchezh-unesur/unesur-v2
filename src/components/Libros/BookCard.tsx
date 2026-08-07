import { Book } from './types';
import BookMetaInfo from './BookMetaInfo';
import BookRating from './BookRating';
import HotBadge from './HotBadge';

interface BookCardProps {
  book: Book;
  onViewDetails: (book: Book) => void;
}

const fileTypeIcons: Record<Book['fileType'], string> = {
  pdf: 'picture_as_pdf',
  doc: 'description',
  epub: 'menu_book',
};

const BookCard = ({ book, onViewDetails }: BookCardProps) => {
  const icon = fileTypeIcons[book.fileType] ?? 'description';

  return (
    <article className="bg-white border border-slate-200 relative group overflow-hidden hover:border-primary/50 transition-colors">
      <div className="absolute top-0 left-0 w-1 h-full bg-primary" aria-hidden="true" />

      <div className="p-6 md:p-8 flex flex-col lg:flex-row gap-6">
        <div className="flex-shrink-0 self-start">
          <div className="w-20 h-24 bg-primary text-white flex flex-col items-center justify-center geometric-accent">
            <span className="material-symbols-outlined text-3xl" aria-hidden="true">
              {icon}
            </span>
            <span className="text-[9px] font-black uppercase tracking-widest mt-1">
              {book.fileType.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-3 flex-wrap mb-2">
            <h3 className="text-base md:text-lg font-black text-primary uppercase tracking-tight">
              {book.title}
            </h3>
            {book.hot && <HotBadge />}
          </div>
          {book.authors && book.authors.length > 0 && (
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">
              Por: {book.authors.join(', ')}
            </p>
          )}
          <div className="mb-4">
            <BookRating rating={book.rating} votes={book.votes} size="sm" />
          </div>
          <BookMetaInfo
            createdAt={book.createdAt}
            updatedAt={book.updatedAt}
            version={book.version}
            fileSizeBytes={book.fileSizeBytes}
            downloads={book.downloads}
          />
        </div>

        <div className="flex flex-col gap-2 flex-shrink-0 self-stretch lg:self-end lg:w-44">
          <a
            href={book.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center px-5 py-3 bg-primary text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary/90 transition-all shadow-lg active:translate-y-0.5"
          >
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-sm" aria-hidden="true">download</span>
              Descargar
            </span>
          </a>
          <button
            type="button"
            onClick={() => onViewDetails(book)}
            className="w-full px-5 py-3 border-2 border-slate-200 text-slate-700 text-[10px] font-black uppercase tracking-[0.2em] hover:border-primary hover:text-primary transition-all inline-flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-sm" aria-hidden="true">info</span>
            Detalles
          </button>
        </div>
      </div>
    </article>
  );
};

export default BookCard;
