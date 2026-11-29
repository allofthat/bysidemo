import { useQuery } from '@tanstack/react-query';
import { useGateway } from '@/shared/api/GatewayProvider';
import { queryKeys } from '@/shared/api/keys';

/** Серверная конфигурация (языки, провайдеры входа, фича-флаги). Меняется редко. */
export function useServerConfig() {
  const gateway = useGateway();
  return useQuery({
    queryKey: queryKeys.config,
    queryFn: () => gateway.config.get(),
    staleTime: 5 * 60_000,
  });
}
