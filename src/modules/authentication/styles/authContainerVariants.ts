import { tv } from "tailwind-variants";

export const authContainer = tv({
  base: "flex flex-col w-[32rem] h-fit",
  variants: {
    spacing: {
      none: 'gap-0',
      xs: 'gap-1',
      sm: 'gap-2',
      md: 'gap-4',
      lg: 'gap-8',
      xl: 'gap-12'
    }
  }
});
