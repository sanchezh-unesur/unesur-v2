export interface Career {
    id: number;
    name: string;
    degree?: string;
    faculty?: string;
    modalities?: string[];
    centers?: string[];
    duration?: number;
    durationText?: string;
    academicRegime?: number;
    academicRegimeText?: string;
    entryRequirements?: string[];
    graduationRequirements?: string[];
    personInCharge?: string;
    personInChargeTitle?: string;
    personInChargeEmail?: string;



    requiredScore?: string;
    additionalRequirement?: string;
    studyPlanDownloadUrl?: string;
    competesForSlot?: boolean;
    description?: string;
    careerProfile?: string[];
    graduateProfile?: string[];
}