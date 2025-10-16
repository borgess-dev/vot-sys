export type CustomColorPickerPropTypes = {
  color: string;
  onColorChange: (newColor: string) => void;
  onCancel: () => void;
};