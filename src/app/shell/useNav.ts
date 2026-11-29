import { useCurrentProject } from '@/entities/project/useCurrentProject';
import { useContextStore } from '@/entities/session/contextStore';
import { useSession } from '@/entities/session/SessionProvider';
import { detectPlatform } from '@/shared/platform/platform';
import { hrefFor, resolveNav } from '../navigation/resolve';
import type { NavNode } from '../navigation/types';

const platform = detectPlatform();
export const currentPlatform = platform;

/** Навигация текущего профиля: только реализованные разделы и готовые ссылки. */
export function useNav() {
  const { activeProfile } = useSession();
  const { project, projects } = useCurrentProject();
  const lastProjectId = useContextStore((s) => s.lastProjectId);
  const projectId = project?.id ?? lastProjectId ?? projects.data?.[0]?.id;
  const role = activeProfile.role;
  const { tree, slots } = resolveNav(role, platform, project?.path);
  const href = (node: NavNode) => hrefFor(role, projectId, node.segment);
  return { tree, slots, href, canNavigate: role !== 'entrepreneur' || projectId !== undefined };
}
