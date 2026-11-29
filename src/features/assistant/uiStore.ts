import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const ASSISTANT_MIN_WIDTH = 280;
export const ASSISTANT_MAX_WIDTH = 520;
export const ASSISTANT_DEFAULT_WIDTH = 340;

interface AssistantUiState {
  /** Десктоп: панель справа раскрыта (ТЗ М03.1). */
  panelOpen: boolean;
  panelWidth: number;
  /** Мобильное: шторка помощника. */
  sheetOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  setPanelWidth: (width: number) => void;
  setSheetOpen: (open: boolean) => void;
  /** Открывает помощника в зависимости от раскладки. */
  openFor: (desktop: boolean) => void;
}

export const clampWidth = (width: number): number =>
  Math.max(ASSISTANT_MIN_WIDTH, Math.min(ASSISTANT_MAX_WIDTH, Math.round(width)));

export const useAssistantUi = create<AssistantUiState>()(
  persist(
    (set) => ({
      panelOpen: true,
      panelWidth: ASSISTANT_DEFAULT_WIDTH,
      sheetOpen: false,
      setPanelOpen: (panelOpen) => set({ panelOpen }),
      setPanelWidth: (width) => set({ panelWidth: clampWidth(width) }),
      setSheetOpen: (sheetOpen) => set({ sheetOpen }),
      openFor: (desktop) => (desktop ? set({ panelOpen: true }) : set({ sheetOpen: true })),
    }),
    { name: 'bv.assistant', partialize: (s) => ({ panelOpen: s.panelOpen, panelWidth: s.panelWidth }) },
  ),
);
