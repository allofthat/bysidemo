import { useSyncExternalStore } from 'react';

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (callback) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', callback);
      return () => media.removeEventListener('change', callback);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Порог между мобильной и десктопной раскладкой (ТЗ М00.2–М00.3). */
export const DESKTOP_QUERY = '(min-width: 1024px)';
