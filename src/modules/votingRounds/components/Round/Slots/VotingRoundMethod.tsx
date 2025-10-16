import { CursorClick20Filled, NumberRow20Filled } from '@fluentui/react-icons';
import type { VotingRoundMethodPropTypes } from '../../../types/VotingRoundPropTypes';
import { Caption1Strong } from '@fluentui/react-components';

export default function VotingRoundMethod({
  method,
}: VotingRoundMethodPropTypes) {
  if (method === 'selection') {
    return (
      <div className="flex flex-row gap-1">
        <CursorClick20Filled className="text-neutral-600" />
        <Caption1Strong className="text-neutral-600">
          Avaliação por seleção
        </Caption1Strong>
      </div>
    );
  }

  return (
    <div className="flex flex-row gap-1">
      <NumberRow20Filled className="text-neutral-600" />
      <Caption1Strong className="text-neutral-600">
        Avaliação por nota
      </Caption1Strong>
    </div>
  );
}
