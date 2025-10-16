export type CriterionType = 'note-input' | 'note-selection' | 'opinion' | 'slider';

export interface Criterion {
    id: string;
    title: string;
    description: string;
    type: CriterionType;
}

export interface CriteriaPageProps {
    criteria: Criterion[];
    displayMode: 'single-page' | 'one-per-page';
    onComplete: (votes: Record<string, any>) => void;
}