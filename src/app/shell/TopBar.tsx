import { useTranslation } from 'react-i18next';
import { useSession } from '@/entities/session/SessionProvider';
import { IconButton } from '@/shared/ui/Button';
import { initials } from '@/shared/lib/initials';
import { Icon } from '@/shared/ui/Icon';
import { Popover } from '@/shared/ui/Popover';
import { AccountPanel } from './AccountPanel';
import { Logo } from './Logo';
import { ProjectSwitcher } from './ProjectSwitcher';
import styles from './TopBar.module.css';

interface TopBarProps {
  desktop: boolean;
  /** Показать кнопку «Открыть помощника» (панель свёрнута). */
  showAssistantToggle: boolean;
  onOpenAssistant: () => void;
  onToggleNav?: () => void;
  navCollapsed?: boolean;
}

/**
 * Верхняя панель (ТЗ М00.2). Поиск, уведомления и мессенджер появятся вместе с модулями М32 и М35.
 */
export function TopBar({ desktop, showAssistantToggle, onOpenAssistant, onToggleNav, navCollapsed }: TopBarProps) {
  const { t } = useTranslation();
  const { account, activeProfile } = useSession();
  return (
    <header className={styles.bar}>
      {desktop && onToggleNav && (
        <IconButton label={navCollapsed ? t('shell.expandMenu') : t('shell.collapseMenu')} onClick={onToggleNav}>
          <Icon name="menu" />
        </IconButton>
      )}
      {!desktop && <Logo compact />}
      {!desktop && (
        <div className={styles.project}>
          <ProjectSwitcher />
        </div>
      )}
      <div className={styles.spacer} />
      {desktop && showAssistantToggle && (
        <IconButton label={t('assistant.open')} onClick={onOpenAssistant}>
          <Icon name="sparkles" />
        </IconButton>
      )}
      {desktop && (
        <Popover label={t('shell.accountMenu')} align="end" trigger={
            <span className={styles.profile}>
              <span className={styles.avatar} aria-hidden="true">{initials(account.name)}</span>
              <span className={styles.profileText}>
                <span>{account.name}</span>
                <small>{t(`roles.${activeProfile.role}`)}</small>
              </span>
            </span>
          }>
          {(close) => <AccountPanel onDone={close} />}
        </Popover>
      )}
    </header>
  );
}
