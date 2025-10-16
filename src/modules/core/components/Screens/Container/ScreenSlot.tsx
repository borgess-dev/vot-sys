import { screenSlot } from '../../../styles/screenContainerVariants';
import type { ScreenSlotPropTypes } from '../../../types/ScreensPropTypes';

export default function ScreenSlot({
  orientation,
  width,
  height,
  spacing,
  paddingX,
  paddingY,
  children,
}: ScreenSlotPropTypes) {
  return (
    <div
      className={screenSlot({
        width: width,
        height: height,
        orientation: orientation,
        spacing: spacing,
        paddingX: paddingX,
        paddingY: paddingY,
      })}
    >
      {children}
    </div>
  );
}
