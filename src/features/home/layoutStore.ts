import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_LAYOUT, normalizeLayout } from './layout';
import type { HomeLayout } from './layout';

interface LayoutState {
  byProject: Record<string, HomeLayout>;
  set: (projectId: string, layout: HomeLayout) => void;
}

export const useLayoutStore = create<LayoutState>()(
  persist(
    (set) => ({
      byProject: {},
      set: (projectId, layout) => set((s) => ({ byProject: { ...s.byProject, [projectId]: layout } })),
    }),
    { name: 'bv.home-layout' },
  ),
);

export function useHomeLayout(projectId: string): [HomeLayout, (layout: HomeLayout) => void] {
  const saved = useLayoutStore((s) => s.byProject[projectId]);
  const set = useLayoutStore((s) => s.set);
  return [saved ? normalizeLayout(saved) : DEFAULT_LAYOUT, (layout) => set(projectId, layout)];
}
