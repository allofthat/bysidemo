import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return <span className={cn(styles.badge, styles[tone], className)}>{children}</span>;
}
