import { useQuery } from '@tanstack/react-query';
import { useGateway } from '@/shared/api/GatewayProvider';
import { queryKeys } from '@/shared/api/keys';

export function useProjects(profileId: string) {
  const gateway = useGateway();
  return useQuery({
    queryKey: queryKeys.projects(profileId),
    queryFn: () => gateway.projects.list(profileId),
  });
}
