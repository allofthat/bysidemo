import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useGateway } from '@/shared/api/GatewayProvider';
import { queryKeys } from '@/shared/api/keys';
import type { HomeDto } from '@/shared/api/contracts/project';
import { toast } from '@/shared/ui/toast';

export function useHome(projectId: string) {
  const gateway = useGateway();
  return useQuery({ queryKey: queryKeys.home(projectId), queryFn: () => gateway.home.get(projectId) });
}

/** Отметка задачи: интерфейс обновляется сразу, при ошибке откатывается (ТЗ М02.1: чекбокс на главном экране). */
export function useSetTaskDone(projectId: string) {
  const gateway = useGateway();
  const client = useQueryClient();
  const { t } = useTranslation();
  const key = queryKeys.home(projectId);

  return useMutation({
    mutationFn: ({ taskId, done }: { taskId: string; done: boolean }) => gateway.home.setTaskDone(projectId, taskId, done),
    onMutate: async ({ taskId, done }) => {
      await client.cancelQueries({ queryKey: key });
      const previous = client.getQueryData<HomeDto>(key);
      if (previous) {
        client.setQueryData<HomeDto>(key, {
          ...previous,
          today: previous.today.map((task) => (task.id === taskId ? { ...task, done } : task)),
        });
      }
      return { previous };
    },
    onError: (_error, _vars, context) => {
      if (context?.previous) client.setQueryData(key, context.previous);
      toast.error(t('home.today.updateError'));
    },
    onSettled: () => client.invalidateQueries({ queryKey: key }),
  });
}

export function useAdviceActions(projectId: string) {
  const gateway = useGateway();
  const client = useQueryClient();
  const { t } = useTranslation();
  const refresh = () => client.invalidateQueries({ queryKey: queryKeys.home(projectId) });
  const onError = () => toast.error(t('home.advice.error'));

  const accept = useMutation({
    mutationFn: (adviceId: string) => gateway.home.acceptAdvice(projectId, adviceId),
    onSuccess: refresh,
    onError,
  });
  const dismiss = useMutation({
    mutationFn: (adviceId: string) => gateway.home.dismissAdvice(projectId, adviceId),
    onSuccess: refresh,
    onError,
  });
  return { accept, dismiss };
}
