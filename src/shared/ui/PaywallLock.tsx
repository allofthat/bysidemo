import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { PaywallOffer, PaywallOption } from '@/shared/api/contracts/common';
import { Button } from './Button';
import { Icon } from './Icon';
import { PaywallDialog } from './PaywallDialog';
import styles from './PaywallLock.module.css';

/** Замок платной функции: польза и «Подробнее» (ТЗ М00.4, М40.2). «Подключить» — когда есть оплата. */
export function PaywallLock({ offer, onConnect }: { offer: PaywallOffer; onConnect?: (option: PaywallOption) => void }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.lock}>
      <Icon name="lock" size={22} />
      <div className={styles.copy}>
        <p className={styles.title}>{t(`paywall.features.${offer.feature}.title`)}</p>
        <p className={styles.text}>{t(`paywall.features.${offer.feature}.benefit`)}</p>
      </div>
      <Button onClick={() => setOpen(true)}>{t('paywall.title')}</Button>
      <PaywallDialog offer={offer} open={open} onClose={() => setOpen(false)} {...(onConnect ? { onConnect } : {})} />
    </div>
  );
}
