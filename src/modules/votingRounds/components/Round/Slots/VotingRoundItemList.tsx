import { Caption1Strong } from '@fluentui/react-components';
import type { VotingRoundItemListPropTypes } from '../../../types/VotingRoundPropTypes';

export default function VotingRoundItemList({
  title,
  children,
}: VotingRoundItemListPropTypes) {
  return (
    <div className="flex flex-col gap-2 w-full">
      <Caption1Strong className="text-neutral-600">{title}</Caption1Strong>

      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}
