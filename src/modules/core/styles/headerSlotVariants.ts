import { tv } from 'tailwind-variants';

export const slotVar = tv({
  base: 'flex flex-row items-center gap-2',
  variants: {
    width: {
      full: 'w-full',
      fit: 'w-fit',
    },
    justify: {
      left: 'flex-start justify-start',
      right: 'flex-end justify-end',
      center: 'justify-center',
    },
  },
});
