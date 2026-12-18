import type { Career } from '../../../models/career';

const modalityColors: Record<string, string> = {
  'Presencial': 'bg-primary text-white',
  'Virtual': 'bg-secondary text-white',
  'B-learning': 'bg-slate-700 text-white',
  'Distancia': 'bg-slate-500 text-white',
};

export function useCareerCard(
  career: Career,
  onViewDetails: (career: Career) => void
) {
  const getModalityClass = (modality: string) =>
    modalityColors[modality] || 'bg-slate-200 text-slate-700';
  const durationLabel = `${career.duration} ${career.durationText ? career.durationText : 'años'}`;
  const academicRegimeLabel = `${career.academicRegime} ${career.academicRegimeText ? career.academicRegimeText : 'semestres'}`;
  const handleViewDetails = () => onViewDetails(career);

  return {
    getModalityClass,
    durationLabel,
    academicRegimeLabel,
    handleViewDetails,
  };
}
