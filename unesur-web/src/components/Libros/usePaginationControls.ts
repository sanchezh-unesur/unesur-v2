const getPageNumbers = (current: number, total: number): (number | 'ellipsis')[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
};

interface PaginationControlsInput {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function usePaginationControls({
  currentPage,
  totalPages,
  onChange,
}: PaginationControlsInput) {
  const pages = getPageNumbers(currentPage, totalPages);
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  return {
    pages,
    isFirst,
    isLast,
    goToFirst: () => onChange(1),
    goToPrevious: () => onChange(currentPage - 1),
    goToNext: () => onChange(currentPage + 1),
    goToLast: () => onChange(totalPages),
    goToPage: (page: number) => onChange(page),
  };
}
