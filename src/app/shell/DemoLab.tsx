import { useId } from 'react';
import type { ChangeEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useScenario } from '@/shared/api/mock/scenario';
import type { AgeScenario, HomeScenario, InvestorStatusScenario } from '@/shared/api/mock/scenario';
import { Dialog } from '@/shared/ui/Dialog';
import styles from './DemoLab.module.css';

const HOME: HomeScenario[] = ['normal', 'empty', 'error', 'stale'];
const AGE: AgeScenario[] = ['adult', 'minor_no_consent', 'minor_consented'];
const INVESTOR: InvestorStatusScenario[] = ['active', 'pending_review', 'rejected'];

/** Демо-сценарии: приёмка состояний экрана, статусов профиля и режима 14–17 лет без backend. Только mock-режим. */
export function DemoLab({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const client = useQueryClient();
  const scenario = useScenario();
  const ids = [useId(), useId(), useId()];

  const apply = (patch: Parameters<typeof scenario.set>[0]) => {
    scenario.set(patch);
    void client.invalidateQueries();
  };
  const onChange = <T extends string>(key: 'home' | 'age' | 'investorStatus') => (event: ChangeEvent<HTMLSelectElement>) =>
    apply({ [key]: event.target.value as T });

  return (
    <Dialog open={open} onClose={onClose} title={t('lab.title')}>
      <p className={styles.hint}>{t('lab.hint')}</p>
      <div className={styles.field}>
        <label htmlFor={ids[0]}>{t('lab.home')}</label>
        <select id={ids[0]} value={scenario.home} onChange={onChange('home')}>
          {HOME.map((v) => <option key={v} value={v}>{t(`lab.homeStates.${v}`)}</option>)}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor={ids[1]}>{t('lab.age')}</label>
        <select id={ids[1]} value={scenario.age} onChange={onChange('age')}>
          {AGE.map((v) => <option key={v} value={v}>{t(`lab.ages.${v}`)}</option>)}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor={ids[2]}>{t('lab.investor')}</label>
        <select id={ids[2]} value={scenario.investorStatus} onChange={onChange('investorStatus')}>
          {INVESTOR.map((v) => <option key={v} value={v}>{t(`lab.investorStatuses.${v}`)}</option>)}
        </select>
      </div>
    </Dialog>
  );
}
