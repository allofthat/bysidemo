import { useTranslation } from 'react-i18next';
import type { ValueType } from '@/shared/api/contracts/common';
import { Icon } from './Icon';
import type { IconName } from './Icon';
import styles from './ValueTypeBadge.module.css';

const ICONS: Record<Exclude<ValueType, 'fact'>, IconName> = {
  calculation: 'calculator',
  estimate: 'approx',
  forecast: 'chart',
};

/** Различает расчёт, оценку и прогноз (ТЗ М00.6). Факт отображается обычным текстом без значка. */
export function ValueTypeBadge({ type }: { type: ValueType }) {
  const { t } = useTranslation();
  if (type === 'fact') return null;
  return (
    <span className={styles.badge}>
      <Icon name={ICONS[type]} size={14} />
      {t(`valueType.${type}`)}
    </span>
  );
}
