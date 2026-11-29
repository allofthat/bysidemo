import { useId, useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useGateway } from '@/shared/api/GatewayProvider';
import { toApiError } from '@/shared/api/errors';
import { MOCK_DEMO_CODE } from '@/shared/api/mock/mockGateway';
import { PHONE_COUNTRIES } from '@/shared/config/countries';
import type { PhoneCountryCode } from '@/shared/config/countries';
import { Button } from '@/shared/ui/Button';
import { Banner } from '@/shared/ui/Banner';
import { ErrorState } from '@/shared/ui/ErrorState';
import { TextField } from '@/shared/ui/TextField';
import { DemoBanner } from '@/app/shell/DemoBanner';
import { isPhoneComplete, toE164 } from './phone';
import { useCountdown } from './useCountdown';
import styles from './LoginPage.module.css';

/** Вход по номеру телефона и коду из SMS (ТЗ М01.2). Т-ID, Сбер ID и 2FA появятся с провайдерами из админ-панели. */
export default function LoginPage() {
  const { t } = useTranslation();
  const gateway = useGateway();
  const client = useQueryClient();
  const navigate = useNavigate();
  const countryId = useId();
  const [country, setCountry] = useState<PhoneCountryCode>('RU');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [remember, setRemember] = useState(true);
  const [codeLength, setCodeLength] = useState(6);
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [seconds, setSeconds] = useCountdown();

  const e164 = toE164(country, phone);
  const requestCode = useMutation({
    mutationFn: () => gateway.auth.requestCode(e164),
    onSuccess: (result) => {
      setCodeLength(result.codeLength);
      setSeconds(result.resendAfterSeconds);
      setStep('code');
    },
  });
  const verify = useMutation({
    mutationFn: () => gateway.auth.verifyCode({ phone: e164, code, rememberDevice: remember }),
    onSuccess: async () => {
      await client.invalidateQueries();
      navigate('/', { replace: true });
    },
  });

  const phoneValid = isPhoneComplete(phone);
  const onPhoneSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (phoneValid) requestCode.mutate();
  };
  const onCodeSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (code.length === codeLength) verify.mutate();
  };
  const verifyKind = verify.error ? toApiError(verify.error).kind : null;

  return (
    <div className={styles.page}>
      <DemoBanner />
      <main className={styles.card}>
        <h1 className={styles.title}>{t('auth.title')}</h1>

        {step === 'phone' ? (
          <form className={styles.form} onSubmit={onPhoneSubmit}>
            <div className={styles.row}>
              <div className={styles.country}>
                <label htmlFor={countryId} className={styles.label}>{t('auth.countryLabel')}</label>
                <select id={countryId} className={styles.select} value={country} onChange={(e) => setCountry(e.target.value as PhoneCountryCode)}>
                  {PHONE_COUNTRIES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {`${t(`auth.countries.${item.code}`)} +${item.dial}`}
                    </option>
                  ))}
                </select>
              </div>
              <TextField
                className={styles.phone}
                label={t('auth.phoneLabel')}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            {phone.length > 0 && !phoneValid && <Banner icon="info">{t('auth.phoneInvalid')}</Banner>}
            {requestCode.isError && <ErrorState error={requestCode.error} />}
            <Button type="submit" variant="primary" busy={requestCode.isPending} disabled={!phoneValid}>
              {t('auth.getCode')}
            </Button>
          </form>
        ) : (
          <form className={styles.form} onSubmit={onCodeSubmit}>
            <p>{t('auth.codeSentTo', { phone: e164 })}</p>
            <TextField
              label={t('auth.codeLabel')}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={codeLength}
              value={code}
              error={verifyKind === 'validation' ? t('auth.codeInvalid') : undefined}
              hint={gateway.mode === 'mock' ? t('auth.demoHint', { code: MOCK_DEMO_CODE }) : undefined}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            />
            <label className={styles.remember}>
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              {t('auth.rememberDevice')}
            </label>
            {verify.isError && verifyKind !== 'validation' && <ErrorState error={verify.error} />}
            <Button type="submit" variant="primary" busy={verify.isPending} disabled={code.length !== codeLength}>
              {t('auth.signIn')}
            </Button>
            <div className={styles.row}>
              <Button variant="ghost" disabled={seconds > 0 || requestCode.isPending} onClick={() => requestCode.mutate()}>
                {seconds > 0 ? t('auth.resendIn', { seconds }) : t('auth.resend')}
              </Button>
              <Button variant="ghost" onClick={() => { setStep('phone'); setCode(''); verify.reset(); }}>
                {t('auth.changePhone')}
              </Button>
            </div>
          </form>
        )}
        <p className={styles.note}>{t('auth.registrationNote')}</p>
      </main>
    </div>
  );
}
