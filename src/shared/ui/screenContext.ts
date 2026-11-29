import { useEffect } from 'react';
import { create } from 'zustand';

/** Идентификаторы экранов, которые умеют называть себя ИИ-помощнику (ТЗ М03.2). */
export type ScreenId = 'home' | 'unknown';

interface ScreenContextState {
  screenId: ScreenId;
  set: (id: ScreenId) => void;
}

export const useScreenContextStore = create<ScreenContextState>((set) => ({
  screenId: 'unknown',
  set: (screenId) => set({ screenId }),
}));

/** Экран объявляет себя, чтобы помощник знал, с какого экрана его открыли. */
export function useRegisterScreen(id: ScreenId): void {
  const set = useScreenContextStore((s) => s.set);
  useEffect(() => {
    set(id);
    return () => set('unknown');
  }, [id, set]);
}
