import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

interface ThemeState {
  preference: ThemePreference;
  setPreference: (value: ThemePreference) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({ preference: 'dark', setPreference: (preference) => set({ preference }) }),
    { name: 'bv.theme' },
  ),
);

export function resolveTheme(preference: ThemePreference, prefersDark: boolean): ResolvedTheme {
  if (preference === 'system') return prefersDark ? 'dark' : 'light';
  return preference;
}

/** Применяет тему к <html> и следит за системной темой, пока выбрано «как в системе». */
export function startThemeSync(): () => void {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const apply = () => {
    const theme = resolveTheme(useThemeStore.getState().preference, media.matches);
    document.documentElement.dataset.theme = theme;
  };
  apply();
  media.addEventListener('change', apply);
  const unsubscribe = useThemeStore.subscribe(apply);
  return () => {
    media.removeEventListener('change', apply);
    unsubscribe();
  };
}
