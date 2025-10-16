import { slotVar } from '../../../styles/headerSlotVariants';
import type { HeaderSlotPropTypes } from '../../../types/HeaderPropTypes';

export default function HeaderSlot({
  size,
  align,
  children,
}: HeaderSlotPropTypes) {
  return (
    <div className={slotVar({ width: size, justify: align })}>
      {children}
    </div>
  );
}
