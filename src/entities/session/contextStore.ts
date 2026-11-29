import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ContextState {
  /** Последний выбранный профиль; если он недоступен, берётся первый активный. */
  activeProfileId: string | null;
  /** Последний открытый проект, чтобы вернуть пользователя туда же. */
  lastProjectId: string | null;
  setActiveProfileId: (id: string | null) => void;
  setLastProjectId: (id: string | null) => void;
  reset: () => void;
}

export const useContextStore = create<ContextState>()(
  persist(
    (set) => ({
      activeProfileId: null,
      lastProjectId: null,
      setActiveProfileId: (activeProfileId) => set({ activeProfileId }),
      setLastProjectId: (lastProjectId) => set({ lastProjectId }),
      reset: () => set({ activeProfileId: null, lastProjectId: null }),
    }),
    { name: 'bv.context' },
  ),
);
