interface BookRatingInput {
  rating?: number;
  votes?: number;
  size?: 'sm' | 'md';
}

export function useBookRating({ rating = 0, votes = 0, size = 'md' }: BookRatingInput) {
  const safeRating = Math.max(0, Math.min(5, Math.round(rating)));
  const starSize = size === 'sm' ? 'text-base' : 'text-lg';
  const stars = Array.from({ length: 5 }, (_, index) => index);

  return {
    safeRating,
    starSize,
    stars,
    votesLabel: `${votes} ${votes === 1 ? 'voto' : 'votos'}`,
  };
}
