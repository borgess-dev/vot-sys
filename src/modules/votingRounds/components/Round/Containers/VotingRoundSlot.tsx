import { votingRoundSlotVariant } from '../../../styles/votingRoundSlotVariants';
import type { VotingRoundSlotPropTypes } from '../../../types/VotingRoundPropTypes';

export default function VotingRoundSlot({
  width,
  height,
  paddingX,
  paddingY,
  orientation,
  children,
}: VotingRoundSlotPropTypes) {
  return (
    <div
      className={votingRoundSlotVariant({
        width: width,
        height: height,
        paddingX: paddingX,
        paddingY: paddingY,
        orientation: orientation,
      })}
    >
      {children}
    </div>
  );
}
