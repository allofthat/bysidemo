import { useQuery } from '@tanstack/react-query';
import { useGateway } from '@/shared/api/GatewayProvider';
import { queryKeys } from '@/shared/api/keys';

export function useEntitlements(profileId: string) {
  const gateway = useGateway();
  return useQuery({
    queryKey: queryKeys.entitlements(profileId),
    queryFn: () => gateway.session.getEntitlements(profileId),
  });
}
