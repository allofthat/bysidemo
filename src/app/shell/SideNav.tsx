import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';
import { Icon } from '@/shared/ui/Icon';
import type { NavNode } from '../navigation/types';
import { Logo } from './Logo';
import { ProjectSwitcher } from './ProjectSwitcher';
import { useNav } from './useNav';
import styles from './SideNav.module.css';

function Item({ node, collapsed, href }: { node: NavNode; collapsed: boolean; href: (n: NavNode) => string }) {
  const { t } = useTranslation();
  const label = t(node.labelKey);
  return (
    <NavLink to={href(node)} end className={styles.link} title={collapsed ? label : undefined} aria-label={collapsed ? label : undefined}>
      {node.icon && <Icon name={node.icon} />}
      {!collapsed && <span>{label}</span>}
    </NavLink>
  );
}

/** Боковая панель по макетам: логотип, переключатель проекта, меню в группах. Сворачивается до иконок. */
export function SideNav({ collapsed }: { collapsed: boolean }) {
  const { t } = useTranslation();
  const { tree, href } = useNav();
  return (
    <div className={styles.side}>
      <div className={styles.head}>
        <Logo compact={collapsed} />
        {!collapsed && <ProjectSwitcher />}
      </div>
      <nav className={styles.nav} aria-label={t('shell.mainNav')}>
        {tree.map((group) => (
          <section key={group.id} className={styles.group} aria-labelledby={`nav-${group.id}`}>
            {!collapsed && (
              <h2 id={`nav-${group.id}`} className={styles.groupTitle}>
                {t(group.labelKey)}
              </h2>
            )}
            <ul className={styles.list}>
              {(group.children ?? [group]).map((node) => (
                <li key={node.id}>
                  <Item node={node} collapsed={collapsed} href={href} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </nav>
    </div>
  );
}
