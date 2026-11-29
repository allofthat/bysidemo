export const queryKeys = {
  config: ['config'] as const,
  session: ['session'] as const,
  entitlements: (profileId: string) => ['entitlements', profileId] as const,
  projects: (profileId: string) => ['projects', profileId] as const,
  home: (projectId: string) => ['home', projectId] as const,
};
