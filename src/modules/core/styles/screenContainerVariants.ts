import { tv } from 'tailwind-variants';

export const screenContainer = tv({
  base: 'flex flex-col flex-1 bg-gray-50',
  variants: {
    spacing: {
      none: 'gap-0',
      xs: 'gap-1',
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-8',
      xl: 'gap-12',
    },
    paddingX: {
      none: 'px-0',
      xs: 'px-2',
      sm: 'px-4',
      md: 'px-6',
      lg: 'px-8',
      xl: 'px-12',
    },
    paddingY: {
      none: 'py-0',
      xs: 'py-2',
      sm: 'py-4',
      md: 'py-6',
      lg: 'py-8',
      xl: 'py-12',
    },
  },
  defaultVariants: {
    spacing: 'none',
    paddingX: 'none',
    paddingY: 'none',
  },
});

export const screenSlot = tv({
  base: 'flex flex-col flex-wrap',
  variants: {
    width: {
      fit: 'w-fit',
      full: 'w-full',
    },
    height: {
      fit: 'h-fit',
      full: 'h-full',
    },
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row',
    },
    spacing: {
      none: 'gap-0',
      xs: 'gap-1',
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-8',
      xl: 'gap-12',
    },
    paddingX: {
      none: 'px-0',
      xs: 'px-2',
      sm: 'px-4',
      md: 'px-6',
      lg: 'px-8',
      xl: 'px-12',
    },
    paddingY: {
      none: 'py-0',
      xs: 'py-2',
      sm: 'py-4',
      md: 'py-6',
      lg: 'py-8',
      xl: 'py-12',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
    spacing: 'none',
    paddingX: 'none',
    paddingY: 'none',
  },
});
