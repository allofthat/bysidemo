import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useGateway } from '@/shared/api/GatewayProvider';
import { toApiError } from '@/shared/api/errors';
import { queryKeys } from '@/shared/api/keys';
import type { AssistantContext } from '@/shared/api/contracts/assistant';
import { toast } from '@/shared/ui/toast';
import { useChatStore } from './chatStore';

let userSeq = 0;

export function useSendMessage(profileId: string, context: AssistantContext) {
  const gateway = useGateway();
  const client = useQueryClient();
  const add = useChatStore((s) => s.add);
  const { t } = useTranslation();

  return useMutation({
    mutationFn: async (text: string) => {
      add({ id: `user-${++userSeq}`, role: 'user', text });
      return gateway.assistant.send({ text, context });
    },
    onSuccess: (message) => add({ id: message.id, role: 'assistant', reply: message.reply, saveable: message.saveable === true }),
    onError: (error) => {
      // Исчерпанный лимит показывает само поле ввода (по свежим данным тарифа), тост не нужен.
      if (toApiError(error).kind !== 'paywall') toast.error(t('assistant.sendError'));
    },
    onSettled: () => client.invalidateQueries({ queryKey: queryKeys.entitlements(profileId) }),
  });
}
