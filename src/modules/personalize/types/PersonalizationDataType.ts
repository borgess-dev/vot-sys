export type InputStyle  = 'outline' | 'underline' | 'filled-lighter' | 'filled-darker';
export type ButtonAppearance = 'primary' | 'outline' | 'elevated' | 'soft';
export type CriteriaDisplayMode = 'single-page' | 'one-per-page';

export type PersonalizationData = {
  logoFile?: File;
  backgroundColor?: string;
  inputColor?: string;
  buttonColor?: string;
  inputAppearance?: InputStyle;
  buttonAppearance?: ButtonAppearance;
  criteriaDisplayMode?: CriteriaDisplayMode;
};