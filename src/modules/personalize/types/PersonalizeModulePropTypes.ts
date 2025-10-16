export type PersonalizeModuleActionsPropTypes = {
  currentStep: number;
  steps: string[];
  onStepClick: (step: number) => void;
};

export type StepIconPropTypes = {
  number: number;
  isActive: boolean;
};