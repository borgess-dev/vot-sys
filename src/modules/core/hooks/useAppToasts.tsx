import {
  Toast,
  ToastTitle,
  ToastBody,
  ToastFooter,
  Button,
  useToastController,
  type ToastIntent,
} from '@fluentui/react-components';

import { GLOBAL_TOASTER_ID } from '../../../main';

type NotifyOptions = {
  intent?: ToastIntent;
  action?: {
    text: string;
    onClick: () => void;
  };
};

export function useAppToasts() {
  const { dispatchToast } = useToastController(GLOBAL_TOASTER_ID);

  const notify = (title: string, body?: string, options?: NotifyOptions) => {
    const { intent = 'info', action } = options || {};

    dispatchToast(
      <Toast>
        <ToastTitle>{title}</ToastTitle>
        {body && <ToastBody>{body}</ToastBody>}
        {action && (
          <ToastFooter>
            <Button appearance="transparent" onClick={action.onClick}>
              {action.text}
            </Button>
          </ToastFooter>
        )}
      </Toast>,
      { intent }
    );
  };

  const notifySuccess = (title: string, body?: string, options?: Pick<NotifyOptions, 'action'>) => {
    notify(title, body, { ...options, intent: 'success' });
  };

  const notifyError = (title: string, body?: string, options?: Pick<NotifyOptions, 'action'>) => {
    notify(title, body, { ...options, intent: 'error' });
  };

  const notifyInfo = (title: string, body?: string, options?: Pick<NotifyOptions, 'action'>) => {
    notify(title, body, { ...options, intent: 'info' });
  };

  const notifyWarning = (title: string, body?: string, options?: Pick<NotifyOptions, 'action'>) => {
    notify(title, body, { ...options, intent: 'warning' });
  };

  return { notify, notifySuccess, notifyError, notifyInfo, notifyWarning };
}