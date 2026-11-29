import { render } from '@testing-library/react';
import { QueryClient } from '@tanstack/react-query';
import { RouterProvider, createMemoryRouter } from 'react-router';
import { Providers } from '@/app/Providers';
import { routes } from '@/app/router';
import { createMockGateway } from '@/shared/api/mock/mockGateway';
import type { MockOptions } from '@/shared/api/mock/mockGateway';

export function setViewport(desktop: boolean) {
  window.matchMedia = ((query: string) =>
    ({
      matches: desktop && query.includes('min-width: 1024px'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as unknown as MediaQueryList) as typeof window.matchMedia;
}

/** Рендерит приложение целиком на mock-шлюзе без задержек. */
export function renderApp(path: string, options: MockOptions = {}) {
  const gateway = createMockGateway({ latencyMs: 0, startSignedIn: true, ...options });
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const view = render(
    <Providers gateway={gateway} client={new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 30_000 } } })}>
      <RouterProvider router={router} />
    </Providers>,
  );
  return { ...view, router, gateway };
}
