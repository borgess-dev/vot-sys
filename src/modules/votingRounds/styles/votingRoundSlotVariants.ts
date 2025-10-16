import { tv } from 'tailwind-variants';

export const votingRoundSlotVariant = tv({
  base: 'flex',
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
      xs: 'px-1',
      sm: 'px-2',
      md: 'px-4',
      lg: 'px-8',
      xl: 'px-12',
    },
    paddingY: {
      none: 'py-0',
      xs: 'py-1',
      sm: 'py-2',
      md: 'py-4',
      lg: 'py-8',
      xl: 'py-12',
    },
  },
});

export const itemContainerVariants = tv({
  base: "flex flex-row px-3 py-2 w-full justify-start items-center border rounded-md",
  variants: {
    colors: {
      purple: "bg-purple-800 border-purple-600",
      blue: "bg-blue-800 border-blue-600",
      pink: "bg-pink-800 border-pink-600",
      red: "bg-red-800 border-red-600",
      green: "bg-green-800 border-green-600",
      yellow: "bg-yellow-800 border-yellow-600"
    }
  }
})
