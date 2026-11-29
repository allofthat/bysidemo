import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';
import { Dialog } from '@/shared/ui/Dialog';
import { Icon } from '@/shared/ui/Icon';
import type { IconName } from '@/shared/ui/Icon';
import { AccountPanel } from './AccountPanel';
import { useNav } from './useNav';
import styles from './BottomNav.module.css';

/**
 * Нижняя панель (ТЗ М00.3): слева от «ИИ» и справа от него разделы роли, «Ещё» открывает
 * полный список. Слоты без реализованного модуля не показываются.
 */
export function BottomNav({ onOpenAssistant }: { onOpenAssistant: () => void }) {
  const { t } = useTranslation();
  const { slots, tree, href } = useNav();
  const [moreOpen, setMoreOpen] = useState(false);
  const [first, second, third] = [slots[0], slots[1], slots[2]];

  const slot = (node: typeof first) =>
    node && (
      <NavLink to={href(node)} end className={styles.item}>
        <Icon name={(node.icon ?? 'grid') as IconName} />
        <span>{t(node.labelKey)}</span>
      </NavLink>
    );

  return (
    <>
      <nav className={styles.bar} aria-label={t('shell.bottomNav')}>
        {slot(first)}
        {slot(second)}
        <button type="button" className={`${styles.item} ${styles.ai}`} onClick={onOpenAssistant}>
          <Icon name="sparkles" />
          <span>{t('nav.assistant')}</span>
        </button>
        {slot(third)}
        <button type="button" className={styles.item} onClick={() => setMoreOpen(true)}>
          <Icon name="more" />
          <span>{t('nav.more')}</span>
        </button>
      </nav>
      <Dialog open={moreOpen} onClose={() => setMoreOpen(false)} title={t('shell.moreTitle')} variant="sheet">
        <ul className={styles.moreList}>
          {tree.flatMap((node) => node.children ?? [node]).map((node) => (
            <li key={node.id}>
              <NavLink to={href(node)} end className={styles.moreLink} onClick={() => setMoreOpen(false)}>
                {t(node.labelKey)}
              </NavLink>
            </li>
          ))}
        </ul>
        <AccountPanel onDone={() => setMoreOpen(false)} />
      </Dialog>
    </>
  );
}
