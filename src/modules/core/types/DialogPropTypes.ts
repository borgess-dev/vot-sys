import type { DialogProps } from '@fluentui/react-components';

export interface ConfirmationDialogProps extends Pick<DialogProps, 'open'> {
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmButtonText?: string;
  cancelButtonText?: string;
  confirmButtonAppearance?: 'primary' | 'secondary' | 'outline' | 'subtle' | 'transparent';
}