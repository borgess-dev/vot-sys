import { useState, useEffect } from 'react';

/**
 * Um hook customizado que monitora se uma media query do CSS corresponde ao viewport atual.
 * @param query A string da media query a ser testada (ex: '(max-width: 768px)').
 * @returns `true` se a query corresponder, `false` caso contrário.
 */
export default function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQueryList = window.matchMedia(query);
    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };
    mediaQueryList.addEventListener('change', listener);
    return () => {
      mediaQueryList.removeEventListener('change', listener);
    };
  }, [query]);
  return matches;
}