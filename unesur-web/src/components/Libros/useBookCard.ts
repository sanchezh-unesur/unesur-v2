import type { Book } from './types';

const fileTypeIcons: Record<Book['fileType'], string> = {
  pdf: 'picture_as_pdf',
  doc: 'description',
  epub: 'menu_book',
};

export function useBookCard(book: Book) {
  return {
    icon: fileTypeIcons[book.fileType] ?? 'description',
    fileTypeLabel: book.fileType.toUpperCase(),
    authorsLabel: book.authors && book.authors.length > 0 ? book.authors.join(', ') : '',
  };
}
