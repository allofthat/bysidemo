import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { Icon } from './Icon';
import type { IconName } from './Icon';
import styles from './Banner.module.css';

export function Banner({ tone = 'info', icon = 'info', children }: { tone?: 'info' | 'warning'; icon?: IconName; children: ReactNode }) {
  return (
    <div className={cn(styles.banner, styles[tone])} role="status">
      <Icon name={icon} size={18} />
      <span>{children}</span>
    </div>
  );
}
