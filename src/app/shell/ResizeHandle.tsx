import { useRef } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { ASSISTANT_MAX_WIDTH, ASSISTANT_MIN_WIDTH } from '@/features/assistant/uiStore';
import styles from './ResizeHandle.module.css';

interface ResizeHandleProps {
  width: number;
  onChange: (width: number) => void;
}

/** Граница панели помощника: меняется перетаскиванием и стрелками клавиатуры (ТЗ М03.1, М00.9). */
export function ResizeHandle({ width, onChange }: ResizeHandleProps) {
  const { t } = useTranslation();
  const start = useRef<{ x: number; width: number } | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, width };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    // Панель справа: движение влево увеличивает ширину.
    onChange(start.current.width + (start.current.x - event.clientX));
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') onChange(width + 20);
    if (event.key === 'ArrowRight') onChange(width - 20);
  };

  return (
    <div
      className={styles.handle}
      role="separator"
      aria-orientation="vertical"
      aria-label={t('assistant.resize')}
      aria-valuemin={ASSISTANT_MIN_WIDTH}
      aria-valuemax={ASSISTANT_MAX_WIDTH}
      aria-valuenow={width}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (start.current = null)}
      onKeyDown={onKeyDown}
    />
  );
}
