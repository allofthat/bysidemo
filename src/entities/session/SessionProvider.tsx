import { createContext, use, useMemo } from 'react';
import type { ReactNode } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Navigate } from 'react-router';
import { useGateway } from '@/shared/api/GatewayProvider';
import { ApiError } from '@/shared/api/errors';
import { queryKeys } from '@/shared/api/keys';
import type { Account, Profile } from '@/shared/api/contracts/session';
import { ErrorState } from '@/shared/ui/ErrorState';
import { EmptyState } from '@/shared/ui/EmptyState';
import { Skeleton } from '@/shared/ui/Skeleton';
import { useTranslation } from 'react-i18next';
import { useContextStore } from './contextStore';
import { canEnterProfile } from './guards';
import { pickActiveProfile } from './session';

interface SessionValue {
  account: Account;
  profiles: Profile[];
  activeProfile: Profile;
  switchProfile: (id: string) => void;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionValue | null>(null);

export function useSession(): SessionValue {
  const value = use(SessionContext);
  if (!value) throw new Error('useSession вне SessionProvider');
  return value;
}

/** Загружает сессию. Не вошедшего пользователя отправляет на экран входа. */
export function SessionProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const gateway = useGateway();
  const client = useQueryClient();
  const query = useQuery({
    queryKey: queryKeys.session,
    queryFn: () => gateway.session.getSession(),
    retry: false,
  });
  const preferredId = useContextStore((s) => s.activeProfileId);
  const setActiveProfileId = useContextStore((s) => s.setActiveProfileId);
  const resetContext = useContextStore((s) => s.reset);

  const value = useMemo<SessionValue | null>(() => {
    if (!query.data) return null;
    const activeProfile = pickActiveProfile(query.data, preferredId);
    if (!activeProfile) return null;
    return {
      account: query.data.account,
      profiles: query.data.profiles,
      activeProfile,
      switchProfile: (id) => {
        const target = query.data.profiles.find((profile) => profile.id === id);
        if (target && canEnterProfile(query.data.account, target).allowed) setActiveProfileId(id);
      },
      signOut: async () => {
        await gateway.auth.logout();
        resetContext();
        client.clear();
      },
    };
  }, [query.data, preferredId, setActiveProfileId, resetContext, gateway, client]);

  if (query.isPending) return <Skeleton height="100dvh" />;
  if (query.error instanceof ApiError && query.error.kind === 'unauthorized') return <Navigate to="/login" replace />;
  if (query.isError) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  if (!value) {
    // Подросток без согласия родителя: экран «Нужно согласие родителя» (ТЗ М01.7), а не вход.
    return (
      <main style={{ padding: 'var(--space-5)' }}>
        <EmptyState
          title={t('guards.consentGateTitle')}
          text={t('guards.consentGateText')}
          action={{
            label: t('shell.logout'),
            onClick: () => {
              void gateway.auth.logout().then(() => {
                resetContext();
                client.clear();
                window.location.assign(`${import.meta.env.BASE_URL}login`);
              });
            },
          }}
        />
      </main>
    );
  }

  return <SessionContext value={value}>{children}</SessionContext>;
}
