import type { CSSProperties } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Skeleton.module.css';

/** Заглушка в форме будущего контента (ТЗ М00.4: без пустых белых экранов). */
export function Skeleton({ width, height = 16, className }: { width?: CSSProperties['width']; height?: CSSProperties['height']; className?: string }) {
  return <span className={cn(styles.skeleton, className)} style={{ width, height }} aria-hidden="true" />;
}
