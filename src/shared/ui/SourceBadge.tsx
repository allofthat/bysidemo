import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { SourceRef } from '@/shared/api/contracts/common';
import { useFormat } from '@/shared/i18n/format';
import { Dialog } from './Dialog';
import styles from './SourceBadge.module.css';

/** Плашка источника и окно «Откуда эта цифра?»: источник, дата, пояснение, ссылка (ТЗ М00.5). */
export function SourceBadge({ source }: { source: SourceRef }) {
  const { t } = useTranslation();
  const format = useFormat();
  const [open, setOpen] = useState(false);
  return (
    <span className={styles.source}>
      {t('source.label', { name: source.name })}
      {', '}
      {t('source.checkedAt', { date: format.date(source.checkedAt) })}
      {' · '}
      <button type="button" className={styles.link} onClick={() => setOpen(true)}>
        {t('source.whereFrom')}
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title={t('source.dialogTitle')}>
        <dl className={styles.details}>
          <dt>{t('source.name')}</dt>
          <dd>{source.name}</dd>
          <dt>{t('source.checked')}</dt>
          <dd>{format.date(source.checkedAt)}</dd>
          <dt>{t('source.method')}</dt>
          <dd>{source.methodology ?? t('source.noMethod')}</dd>
        </dl>
        {source.url && (
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {t('source.open')}
          </a>
        )}
      </Dialog>
    </span>
  );
}
