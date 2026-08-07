interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}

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

const PageButton = ({
  disabled,
  active,
  onClick,
  ariaLabel,
  children,
}: {
  disabled?: boolean;
  active?: boolean;
  onClick: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}) => {
  const base =
    'min-w-[40px] h-10 px-2 flex items-center justify-center border-2 text-sm font-black transition-all';
  const stateStyles = active
    ? 'bg-primary text-white border-primary'
    : disabled
      ? 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
      : 'bg-white text-slate-700 border-slate-200 hover:border-primary hover:text-primary';

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-current={active ? 'page' : undefined}
      className={`${base} ${stateStyles}`}
    >
      {children}
    </button>
  );
};

const PaginationControls = ({ currentPage, totalPages, onChange, className = '' }: PaginationControlsProps) => {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  return (
    <nav aria-label="Paginación" className={`flex flex-wrap items-center gap-2 ${className}`}>
      <PageButton
        disabled={isFirst}
        onClick={() => onChange(1)}
        ariaLabel="Primera página"
      >
        <span className="material-symbols-outlined text-base">first_page</span>
      </PageButton>
      <PageButton
        disabled={isFirst}
        onClick={() => onChange(currentPage - 1)}
        ariaLabel="Página anterior"
      >
        <span className="material-symbols-outlined text-base">chevron_left</span>
      </PageButton>
      {pages.map((p, i) =>
        p === 'ellipsis' ? (
          <span
            key={`e-${i}`}
            className="min-w-[40px] h-10 flex items-center justify-center text-slate-400 font-black"
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <PageButton
            key={p}
            active={p === currentPage}
            onClick={() => onChange(p)}
            ariaLabel={`Ir a página ${p}`}
          >
            {p}
          </PageButton>
        )
      )}
      <PageButton
        disabled={isLast}
        onClick={() => onChange(currentPage + 1)}
        ariaLabel="Página siguiente"
      >
        <span className="material-symbols-outlined text-base">chevron_right</span>
      </PageButton>
      <PageButton
        disabled={isLast}
        onClick={() => onChange(totalPages)}
        ariaLabel="Última página"
      >
        <span className="material-symbols-outlined text-base">last_page</span>
      </PageButton>
    </nav>
  );
};

export default PaginationControls;
