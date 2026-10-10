export interface Career {
  id: number;
  name: string;
  degree: string;
  faculty: string;
  modalities: string[];
  centers: string[];
  duration: number;
  requiredScore: string;
  additionalRequirement?: string;
  studyPlanUrl?: string; //TODO: eliminar??
  studyPlanDownloadUrl?: string;
  competesForSlot?: boolean;
  description?: string;
  careerProfile?: string[];
  graduateProfile?: string[];
}

export interface CareerFilters {
  search: string;
  faculty?: string;
  modality?: string;
}