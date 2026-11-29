import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGateway } from '@/shared/api/GatewayProvider';
import { Banner } from '@/shared/ui/Banner';
import { Button } from '@/shared/ui/Button';
import { DemoLab } from './DemoLab';

/** Пока данные не с сервера, интерфейс честно об этом говорит и даёт переключить демо-сценарии. */
export function DemoBanner({ withLab = true }: { withLab?: boolean }) {
  const { t } = useTranslation();
  const gateway = useGateway();
  const [open, setOpen] = useState(false);
  if (gateway.mode !== 'mock') return null;
  return (
    <>
      <Banner tone="warning">
        {t('demo.banner')}{' '}
        {withLab && (
          <Button variant="ghost" onClick={() => setOpen(true)}>
            {t('lab.open')}
          </Button>
        )}
      </Banner>
      {withLab && <DemoLab open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
