interface BookRatingProps {
  rating?: number;
  votes?: number;
  size?: 'sm' | 'md';
  className?: string;
}

const BookRating = ({ rating = 0, votes = 0, size = 'md', className = '' }: BookRatingProps) => {
  const safeRating = Math.max(0, Math.min(5, Math.round(rating)));
  const starSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center" role="img" aria-label={`${safeRating} de 5 estrellas`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`material-symbols-outlined ${starSize} ${i < safeRating ? 'text-secondary' : 'text-slate-200'}`}
            style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
            aria-hidden="true"
          >
            star
          </span>
        ))}
      </div>
      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
        ({votes} {votes === 1 ? 'voto' : 'votos'})
      </span>
    </div>
  );
};

export default BookRating;
