import { tv } from 'tailwind-variants';

export const sidebarSlot = tv({
  base: 'flex flex-row md:flex-col items-center gap-2',
  variants: {
    width: {
      full: 'w-full h-full',
      fit: 'w-full h-fit',
    },
    justify: {
      top: 'flex-start justify-start',
      bottom: 'flex-end justify-end',
      center: 'justify-center',
    },
    spacing: {
      none: 'gap-0',
      xs: 'gap-1',
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-8',
      xl: 'gap-12',
    },
  },
});
