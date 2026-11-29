import { createContext, use } from 'react';
import type { ReactNode } from 'react';
import type { ApiGateway } from './gateway';

const GatewayContext = createContext<ApiGateway | null>(null);

export function GatewayProvider({ gateway, children }: { gateway: ApiGateway; children: ReactNode }) {
  return <GatewayContext value={gateway}>{children}</GatewayContext>;
}

export function useGateway(): ApiGateway {
  const gateway = use(GatewayContext);
  if (!gateway) throw new Error('useGateway вне GatewayProvider');
  return gateway;
}
