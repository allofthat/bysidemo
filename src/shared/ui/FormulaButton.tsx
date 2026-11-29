import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dialog } from './Dialog';
import styles from './SourceBadge.module.css';

/** Кнопка «Как посчитано» у расчётных значений (ТЗ М00.6). */
export function FormulaButton({ hint }: { hint: string }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={styles.link} onClick={() => setOpen(true)}>
        {t('source.howCalculated')}
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title={t('source.formulaTitle')}>
        <p>{hint}</p>
      </Dialog>
    </>
  );
}
