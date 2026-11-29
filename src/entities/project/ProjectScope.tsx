import { createContext, use, useEffect } from 'react';
import { Navigate, Outlet, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { ProjectSummary } from '@/shared/api/contracts/project';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { Skeleton } from '@/shared/ui/Skeleton';
import { useContextStore } from '../session/contextStore';
import { useSession } from '../session/SessionProvider';
import { useProjects } from './queries';

const ProjectContext = createContext<ProjectSummary | null>(null);

/** Текущий проект. Источник правды — адрес /p/:projectId (ссылки из бота ведут на конкретный экран). */
export function useProject(): ProjectSummary {
  const project = use(ProjectContext);
  if (!project) throw new Error('useProject вне ProjectScope');
  return project;
}

export function ProjectScope() {
  const { t } = useTranslation();
  const { projectId } = useParams();
  const { activeProfile } = useSession();
  const projects = useProjects(activeProfile.id);
  const setLastProjectId = useContextStore((s) => s.setLastProjectId);
  const project = projects.data?.find((item) => item.id === projectId);

  useEffect(() => {
    if (project) setLastProjectId(project.id);
  }, [project, setLastProjectId]);

  if (activeProfile.role !== 'entrepreneur') return <Navigate to="/" replace />;
  if (projects.isPending) return <Skeleton height={240} />;
  if (projects.isError) return <ErrorState error={projects.error} onRetry={() => void projects.refetch()} />;
  if (!project) {
    const first = projects.data[0];
    return first ? (
      <Navigate to={`/p/${first.id}`} replace />
    ) : (
      <EmptyState title={t('shell.noProjectsTitle')} text={t('shell.noProjectsText')} />
    );
  }
  return (
    <ProjectContext value={project}>
      <Outlet />
    </ProjectContext>
  );
}
