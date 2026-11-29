// Реестр реализованных модулей и синхронизация навигации (М00–М44)
export interface ModuleRegistryItem {
  code: string;
  route: string;
  implemented: boolean;
}

export const IMPLEMENTED_MODULES: ReadonlyArray<ModuleRegistryItem> = [
  { code: 'М01', route: '/auth', implemented: true },
  { code: 'М02', route: '/p/:projectId/home', implemented: true },
  { code: 'М03', route: '/p/:projectId/assistant', implemented: true },
  { code: 'М04', route: '/p/:projectId/onboarding', implemented: true },
  { code: 'М05', route: '/p/:projectId/roadmap', implemented: true },
  { code: 'М06', route: '/p/:projectId/location', implemented: false },
  { code: 'М07', route: '/p/:projectId/demand', implemented: false },
  { code: 'М39', route: '/r/:role/home', implemented: true },
  { code: 'М40', route: '/billing', implemented: true },
  { code: 'М41', route: '/admin', implemented: false },
  { code: 'М44', route: '/settings/locale', implemented: true },
];
