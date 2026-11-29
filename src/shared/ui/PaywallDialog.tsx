import { useTranslation } from 'react-i18next';
import type { PaywallOffer, PaywallOption } from '@/shared/api/contracts/common';
import { useFormat } from '@/shared/i18n/format';
import { Button } from './Button';
import { Dialog } from './Dialog';
import styles from './PaywallDialog.module.css';

interface PaywallDialogProps {
  offer: PaywallOffer;
  open: boolean;
  onClose: () => void;
  /** Передаётся, когда появится оплата (М40). Без него окно только информирует. */
  onConnect?: (option: PaywallOption) => void;
}

/** Окно «Платная функция» (ТЗ М40.2). Цены берутся только из offer, пришедшего с сервера. */
export function PaywallDialog({ offer, open, onClose, onConnect }: PaywallDialogProps) {
  const { t } = useTranslation();
  const format = useFormat();
  const featureKey = offer.feature;

  return (
    <Dialog open={open} onClose={onClose} title={t('paywall.title')}>
      <div className={styles.copy}>
        <h3 className={styles.feature}>{t(`paywall.features.${featureKey}.title`)}</h3>
        <p className={styles.benefit}>{t(`paywall.features.${featureKey}.benefit`)}</p>
      </div>
      <ul className={styles.options} aria-label={t('paywall.optionsTitle')}>
        {offer.options.map((option) => (
          <li key={option.kind} className={styles.option}>
            <div>
              <p className={styles.optionName}>{t(`paywall.option.${option.kind}`)}</p>
              <p className={styles.optionMeta}>
                {option.price && `${format.money(option.price)}${option.period ? ` ${t(`paywall.period.${option.period}`)}` : ''}`}
                {option.trialDays !== undefined && t('paywall.trialDays', { count: option.trialDays })}
              </p>
            </div>
            {onConnect && (
              <Button variant="primary" onClick={() => onConnect(option)}>
                {t(`paywall.option.${option.kind}`)}
              </Button>
            )}
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
