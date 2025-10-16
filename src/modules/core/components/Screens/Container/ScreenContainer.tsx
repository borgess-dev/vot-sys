import { screenContainer } from '../../../styles/screenContainerVariants';
import type { ScreenContainerPropTypes } from '../../../types/ScreensPropTypes';

export default function ScreenContainer({
  spacing,
  paddingX,
  paddingY,
  children,
}: ScreenContainerPropTypes) {
  return (
    <div
      className={screenContainer({
        spacing: spacing,
        paddingX: paddingX,
        paddingY: paddingY,
      })}
    >
      {children}
    </div>
  );
}
