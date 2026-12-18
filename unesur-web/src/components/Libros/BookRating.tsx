import { useBookRating } from './useBookRating';

interface BookRatingProps {
  rating?: number;
  votes?: number;
  size?: 'sm' | 'md';
  className?: string;
}

const BookRating = ({ rating, votes, size, className = '' }: BookRatingProps) => {
  const { safeRating, starSize, stars, votesLabel } = useBookRating({ rating, votes, size });

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center" role="img" aria-label={`${safeRating} de 5 estrellas`}>
        {stars.map((i) => (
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
        ({votesLabel})
      </span>
    </div>
  );
};

export default BookRating;
