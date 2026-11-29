import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UiPrefsState {
  navCollapsed: boolean;
  toggleNav: () => void;
}

export const useUiPrefs = create<UiPrefsState>()(
  persist((set) => ({ navCollapsed: false, toggleNav: () => set((s) => ({ navCollapsed: !s.navCollapsed })) }), {
    name: 'bv.ui',
  }),
);
