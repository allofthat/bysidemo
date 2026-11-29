import { useMatch } from 'react-router';
import { useSession } from '../session/SessionProvider';
import { useProjects } from './queries';

/** Текущий проект по адресу — для частей оболочки, которые стоят выше ProjectScope. */
export function useCurrentProject() {
  const match = useMatch('/p/:projectId/*');
  const { activeProfile } = useSession();
  const projects = useProjects(activeProfile.id);
  const project = projects.data?.find((item) => item.id === match?.params.projectId);
  return { project, projects };
}
