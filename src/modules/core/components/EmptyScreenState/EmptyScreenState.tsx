import { Button, Subtitle2, Title2 } from '@fluentui/react-components';
import ghost from '../../assets/ghost.svg';
import type { EmptyScreenStatePropTypes } from '../../types/ScreensPropTypes';
import { Add20Filled } from '@fluentui/react-icons';

export default function EmptyScreenState({
  title,
  message,
  label,
  callback,
}: EmptyScreenStatePropTypes) {
  return (
    <div className="flex flex-1 h-[46rem] flex-col justify-center items-center gap-4">
      <img
        src={ghost}
        alt="Ilustração de Fantasma."
        className="max-w-[300px]"
      />
      <div className="text-center w-full">
        <Title2 className="text-neutral-800">{title}</Title2>
      </div>

      <div className="text-center w-1/3">
        <Subtitle2 className="text-neutral-600">{message}</Subtitle2>
      </div>
      <Button appearance="primary" icon={<Add20Filled />} size="large" onClick={callback}>
        {label}
      </Button>
    </div>
  );
}
