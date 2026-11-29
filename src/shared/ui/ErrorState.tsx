import { useTranslation } from 'react-i18next';
import { toApiError } from '@/shared/api/errors';
import { Button } from './Button';
import { Icon } from './Icon';
import styles from './ErrorState.module.css';

/**
 * Ошибка без технических кодов (ТЗ М00.4). Ссылка «Написать в поддержку» появится
 * вместе с экраном обращений: пока куда вести пользователя, не определено.
 */
export function ErrorState({ error, onRetry }: { error: unknown; onRetry?: () => void }) {
  const { t } = useTranslation();
  const apiError = toApiError(error);
  return (
    <div className={styles.error} role="alert">
      <Icon name="alert" size={22} />
      <div className={styles.copy}>
        <p className={styles.title}>{t('states.errorTitle')}</p>
        <p className={styles.text}>{t(`states.errors.${apiError.kind}`)}</p>
      </div>
      {onRetry && (
        <Button icon={<Icon name="refresh" size={16} />} onClick={onRetry}>
          {t('common.retry')}
        </Button>
      )}
    </div>
  );
}
