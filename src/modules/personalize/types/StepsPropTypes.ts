import type { PersonalizationData } from './PersonalizationDataType';

export type Step1LogoPropTypes = {
    logoPreview: string | null;
    onFileSelect: (file: File) => void;
};

export type StepsPropTypes = {
    formData: PersonalizationData;
    setFormData: React.Dispatch<React.SetStateAction<PersonalizationData>>;
};
