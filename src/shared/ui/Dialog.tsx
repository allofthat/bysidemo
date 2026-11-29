import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/shared/lib/cn';
import { Icon } from './Icon';
import { IconButton } from './Button';
import styles from './Dialog.module.css';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** center — окно по центру; sheet — шторка снизу (мобильный паттерн). */
  variant?: 'center' | 'sheet';
  /** false — без собственной шапки (содержимое рисует свою). */
  showHeader?: boolean;
  children: ReactNode;
}

/** Модальное окно на нативном <dialog>: фокус-ловушка, Esc и подписи из коробки. */
export function Dialog({ open, onClose, title, variant = 'center', showHeader = true, children }: DialogProps) {
  const { t } = useTranslation();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={cn(styles.dialog, styles[variant])}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <div className={cn(styles.body, !showHeader && styles.bare)}>
          {showHeader && (
          <header className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            <IconButton label={t('common.close')} onClick={onClose}>
              <Icon name="close" />
            </IconButton>
          </header>
          )}
          {children}
        </div>
      )}
    </dialog>
  );
}
