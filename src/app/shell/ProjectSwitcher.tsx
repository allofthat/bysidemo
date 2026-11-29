import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';
import { useCurrentProject } from '@/entities/project/useCurrentProject';
import { Popover } from '@/shared/ui/Popover';
import { Badge } from '@/shared/ui/Badge';
import styles from './ProjectSwitcher.module.css';

/** Переключатель проектов (ТЗ М02.2). «Создать проект» и «Все проекты» появятся вместе с их экранами. */
export function ProjectSwitcher() {
  const { t } = useTranslation();
  const { project, projects } = useCurrentProject();
  const list = projects.data ?? [];
  if (list.length === 0) return null;

  return (
    <Popover label={t('shell.projectSwitcher')} trigger={<span className={styles.name}>{project?.name ?? t('shell.projectSwitcher')}</span>}>
      {(close) => (
        <ul className={styles.list}>
          {list.map((item) => (
            <li key={item.id}>
              <NavLink to={`/p/${item.id}`} className={styles.item} onClick={close} aria-current={item.id === project?.id ? 'page' : undefined}>
                <span className={styles.itemName}>{item.name}</span>
                <Badge>{item.stageName}</Badge>
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </Popover>
  );
}
