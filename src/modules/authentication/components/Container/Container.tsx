import { authContainer } from '../../styles/authContainerVariants';
import type { AuthContainerPropTypes } from '../../types/AuthenticationPropTypes';

export default function Container({
  spacing,
  children,
}: AuthContainerPropTypes) {
  return <div className={authContainer({ spacing: spacing })}>{children}</div>;
}
