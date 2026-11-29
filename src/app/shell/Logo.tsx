import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import styles from './Logo.module.css';

/** Логотип по макетам: знак «B» с градиентом, словесный знак и слоган. */
export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation();
  return (
    <Link to="/" className={styles.logo} aria-label={t('shell.brand')}>
      <span className={styles.mark} aria-hidden="true">B</span>
      {!compact && (
        <span className={styles.text}>
          <span className={styles.name}>
            Busi<span className={styles.accent}>Verse</span>
          </span>
          <span className={styles.tagline}>{t('shell.tagline')}</span>
        </span>
      )}
    </Link>
  );
}
