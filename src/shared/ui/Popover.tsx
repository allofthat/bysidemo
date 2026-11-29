import { useEffect, useId, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';
import { Icon } from './Icon';
import styles from './Popover.module.css';

interface PopoverProps {
  /** Подпись кнопки для экранных дикторов. */
  label: string;
  /** Содержимое кнопки-триггера. */
  trigger: ReactNode;
  align?: 'start' | 'end';
  children: (close: () => void) => ReactNode;
}

/** Выпадающая панель: закрывается по Esc, клику снаружи и возвращает фокус на кнопку. */
export function Popover({ label, trigger, align = 'start', children }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={styles.root}>
      <button
        ref={button}
        type="button"
        className={styles.trigger}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        {trigger}
        <Icon name="chevron-down" size={16} />
      </button>
      {open && (
        <div id={panelId} className={cn(styles.panel, align === 'end' && styles.end)}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
