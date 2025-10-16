import type { VotingRoundContainerPropTypes } from '../../../types/VotingRoundPropTypes';

export default function VotingRoundContainer({
  children,
}: VotingRoundContainerPropTypes) {
  return (
    <div className="flex flex-1 flex-col w-72 h-full bg-neutral-100 border border-neutral-200 px-3 py-2 gap-2 rounded-lg">
      {children}
    </div>
  );
}
