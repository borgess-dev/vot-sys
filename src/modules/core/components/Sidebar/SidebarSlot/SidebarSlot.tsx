import { sidebarSlot } from "../../../styles/sidebarSlotVariants";
import type { SidebarSlotPropTypes } from "../../../types/SidebarPropTypes";

export default function SidebarSlot({ size, justify, spacing, children }: SidebarSlotPropTypes) {
  return (
      <div className={sidebarSlot({ width: size, justify: justify, spacing: spacing })}>
        {children}
      </div>
    );
}
