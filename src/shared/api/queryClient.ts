import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './errors';

/** Повторять имеет смысл только временные сбои: сеть, сервер, лимит запросов. */
export function createQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error) => error instanceof ApiError && error.retryable && failureCount < 2,
      },
    },
  });
}
