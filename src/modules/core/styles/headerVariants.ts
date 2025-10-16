import { tv } from 'tailwind-variants';

export const header = tv({
  base: 'flex flex-row justify-start items-center w-full h-10 p-2',
  variants: {
    color: {
      primary: 'bg-gray-50 border-b border-gray-300',
      transparent: 'bg-transparent',
    },
  },
});
