import { useState } from 'react';
import type { ReactNode } from 'react';
import type { QueryClient } from '@tanstack/react-query';
import { QueryClientProvider } from '@tanstack/react-query';
import { I18nextProvider } from 'react-i18next';
import { GatewayProvider } from '@/shared/api/GatewayProvider';
import type { ApiGateway } from '@/shared/api/gateway';
import { createQueryClient } from '@/shared/api/queryClient';
import { i18n } from '@/shared/i18n';

export function Providers({ gateway, client: injected, children }: { gateway: ApiGateway; client?: QueryClient; children: ReactNode }) {
  const [created] = useState(createQueryClient);
  const client = injected ?? created;
  return (
    <I18nextProvider i18n={i18n}>
      <GatewayProvider gateway={gateway}>
        <QueryClientProvider client={client}>{children}</QueryClientProvider>
      </GatewayProvider>
    </I18nextProvider>
  );
}
