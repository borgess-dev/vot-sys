import { header } from '../../../styles/headerVariants';
import type { HeaderPropTypes } from '../../../types/HeaderPropTypes';

export default function HeaderContainer({ variant, children }: HeaderPropTypes) {
  return (
    <header className={header({ color: variant })}>
      {children}
    </header>
  );
}
