import { Navigate, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useProjects } from '@/entities/project/queries';
import { useContextStore } from '@/entities/session/contextStore';
import { useSession } from '@/entities/session/SessionProvider';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Skeleton } from '@/shared/ui/Skeleton';

/** Корень: ведёт в последний или первый проект предпринимателя. */
export function RootRedirect() {
  const { t } = useTranslation();
  const { activeProfile } = useSession();
  const lastProjectId = useContextStore((s) => s.lastProjectId);
  const projects = useProjects(activeProfile.id);

  if (activeProfile.role !== 'entrepreneur') {
    return <Navigate to={`/r/${activeProfile.role}`} replace />;
  }
  if (projects.isPending) return <Skeleton height={240} />;
  if (projects.isError) return <ErrorState error={projects.error} onRetry={() => void projects.refetch()} />;
  const target = projects.data.find((p) => p.id === lastProjectId) ?? projects.data[0];
  if (!target) return <EmptyState title={t('shell.noProjectsTitle')} text={t('shell.noProjectsText')} />;
  return <Navigate to={`/p/${target.id}`} replace />;
}

/** Экраны роли ещё не реализованы (М39): честное сообщение вместо пустой страницы. */
export function RoleNotReady() {
  const { t } = useTranslation();
  return <EmptyState title={t('shell.roleNotReadyTitle')} text={t('shell.roleNotReadyText')} />;
}

export function NotFound() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <EmptyState
      title={t('shell.notFoundTitle')}
      text={t('shell.notFoundText')}
      action={{ label: t('shell.toHome'), onClick: () => navigate('/') }}
    />
  );
}
