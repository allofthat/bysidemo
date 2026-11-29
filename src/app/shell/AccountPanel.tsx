import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useSession } from '@/entities/session/SessionProvider';
import { useServerConfig } from '@/entities/config/useServerConfig';
import { canEnterProfile } from '@/entities/session/guards';
import { LOCALE_META } from '@/shared/i18n/locales';
import { useLocaleStore } from '@/shared/i18n/locale';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import type { IconName } from '@/shared/ui/Icon';
import { useThemeStore } from '@/shared/ui/theme';
import type { ThemePreference } from '@/shared/ui/theme';
import styles from './AccountPanel.module.css';

const THEMES: Array<{ value: ThemePreference; icon: IconName; key: 'themeSystem' | 'themeLight' | 'themeDark' }> = [
  { value: 'system', icon: 'monitor', key: 'themeSystem' },
  { value: 'light', icon: 'sun', key: 'themeLight' },
  { value: 'dark', icon: 'moon', key: 'themeDark' },
];

/** Профили (ТЗ М01.3), тема (М00.7) и выход. Общая для меню аккаунта и шторки «Ещё». */
export function AccountPanel({ onDone }: { onDone: () => void }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { account, profiles, activeProfile, switchProfile, signOut } = useSession();
  const config = useServerConfig();
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const locales = config.data?.locales ?? [];
  const theme = useThemeStore((s) => s.preference);
  const setTheme = useThemeStore((s) => s.setPreference);

  return (
    <div className={styles.panel}>
      <p className={styles.name}>{account.name}</p>

      <section aria-label={t('shell.profileSwitcher')}>
        <ul className={styles.list}>
          {profiles.map((profile) => {
            const decision = canEnterProfile(account, profile);
            const enterable = decision.allowed;
            const current = profile.id === activeProfile.id;
            return (
              <li key={profile.id}>
                <button
                  type="button"
                  className={styles.profile}
                  aria-current={current || undefined}
                  disabled={!enterable}
                  onClick={() => {
                    switchProfile(profile.id);
                    onDone();
                  }}
                >
                  <span className={styles.profileMain}>
                    <span className={styles.role}>{t(`roles.${profile.role}`)}</span>
                    {!decision.allowed && <span className={styles.hint}>{t(`guards.reason.${decision.block}`)}</span>}
                  </span>
                  {profile.verified && <Badge tone="success">{t('shell.verified')}</Badge>}
                  {profile.status !== 'active' && <Badge tone="warning">{t(`profileStatus.${profile.status}`)}</Badge>}
                  {profile.unreadNotifications > 0 && (
                    <Badge tone="primary">{t('shell.unread', { count: profile.unreadNotifications })}</Badge>
                  )}
                  {current && <Icon name="check" size={16} />}
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {locales.length > 1 && (
        <section className={styles.language}>
          <label htmlFor="language-select" className={styles.languageLabel}>
            {t('language.title')}
          </label>
          <select id="language-select" className={styles.select} value={locale} onChange={(e) => setLocale(e.target.value as typeof locale)}>
            {locales.map((code) => (
              <option key={code} value={code}>
                {LOCALE_META[code].label}
              </option>
            ))}
          </select>
          <p className={styles.hint}>{t('language.hint')}</p>
        </section>
      )}

      <section aria-label={t('shell.theme')} className={styles.themes}>
        {THEMES.map((item) => (
          <button
            key={item.value}
            type="button"
            className={styles.theme}
            aria-pressed={theme === item.value}
            onClick={() => setTheme(item.value)}
          >
            <Icon name={item.icon} size={16} />
            {t(`shell.${item.key}`)}
          </button>
        ))}
      </section>

      <Button
        variant="ghost"
        icon={<Icon name="logout" size={16} />}
        onClick={() => {
          onDone();
          void signOut().then(() => navigate('/login', { replace: true }));
        }}
      >
        {t('shell.logout')}
      </Button>
    </div>
  );
}
