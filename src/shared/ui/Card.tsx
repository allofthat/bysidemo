import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import styles from './Card.module.css';

interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  /** Действия в шапке карточки (кнопки, ссылки). */
  actions?: ReactNode;
  headingId?: string;
}

export function Card({ title, actions, headingId, className, children, ...rest }: CardProps) {
  return (
    <section className={cn(styles.card, className)} aria-labelledby={title ? headingId : undefined} {...rest}>
      {(title || actions) && (
        <header className={styles.header}>
          {title && (
            <h2 id={headingId} className={styles.title}>
              {title}
            </h2>
          )}
          {actions}
        </header>
      )}
      {children}
    </section>
  );
}
