export type ApiMode = 'mock' | 'http';

function readMode(raw: string | undefined): ApiMode {
  return raw === 'http' ? 'http' : 'mock';
}

export const env = {
  apiMode: readMode(import.meta.env.VITE_API_MODE),
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
} as const;
