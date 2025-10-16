import {
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  Button,
} from '@fluentui/react-components';
import type { ConfirmationDialogProps } from '../../types/DialogPropTypes';

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmButtonText = 'Confirmar',
  cancelButtonText = 'Cancelar',
  confirmButtonAppearance = 'primary',
}) => {
  return (
    <Dialog
      open={open}
      onOpenChange={(_, data) => !data.open && onCancel()}
      modalType="alert"
    >
      <DialogSurface>
        <DialogBody>
          <DialogTitle>{title}</DialogTitle>
          <DialogContent>{message}</DialogContent>
          <DialogActions>
            <Button appearance={confirmButtonAppearance} onClick={onConfirm}>
              {confirmButtonText}
            </Button>
            <Button appearance="secondary" onClick={onCancel}>
              {cancelButtonText}
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
};

export default ConfirmationDialog;