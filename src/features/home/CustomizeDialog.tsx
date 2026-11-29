import { useTranslation } from 'react-i18next';
import { Dialog } from '@/shared/ui/Dialog';
import { IconButton } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';
import { PINNED_BLOCK, moveBlock, toggleBlock } from './layout';
import type { HomeLayout } from './layout';
import styles from './CustomizeDialog.module.css';

interface CustomizeDialogProps {
  open: boolean;
  onClose: () => void;
  layout: HomeLayout;
  onChange: (layout: HomeLayout) => void;
}

/** «Настроить главный экран»: скрыть и переставить блоки, кроме «Внимание» (ТЗ М02.1). */
export function CustomizeDialog({ open, onClose, layout, onChange }: CustomizeDialogProps) {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onClose={onClose} title={t('home.customizeTitle')}>
      <p className={styles.hint}>{t('home.customizeHint')}</p>
      <ul className={styles.list}>
        {layout.order.map((id, index) => {
          const hidden = layout.hidden.includes(id);
          const name = t(`home.blocks.${id}`);
          return (
            <li key={id} className={styles.row}>
              <label className={styles.label}>
                <input
                  type="checkbox"
                  checked={!hidden}
                  disabled={id === PINNED_BLOCK}
                  aria-label={t(hidden ? 'home.show' : 'home.hide', { block: name })}
                  onChange={() => onChange(toggleBlock(layout, id))}
                />
                {name}
              </label>
              <IconButton label={t('home.moveUp', { block: name })} disabled={index === 0} onClick={() => onChange(moveBlock(layout, id, -1))}>
                <Icon name="arrow-up" size={16} />
              </IconButton>
              <IconButton
                label={t('home.moveDown', { block: name })}
                disabled={index === layout.order.length - 1}
                onClick={() => onChange(moveBlock(layout, id, 1))}
              >
                <Icon name="arrow-down" size={16} />
              </IconButton>
            </li>
          );
        })}
      </ul>
    </Dialog>
  );
}
