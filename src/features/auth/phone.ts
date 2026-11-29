import { PHONE_COUNTRIES } from '@/shared/config/countries';
import type { PhoneCountryCode } from '@/shared/config/countries';

export const nationalDigits = (input: string): string => input.replace(/\D/g, '');

/** Национальная часть номера: 9–10 цифр (достаточно для всех стран из списка). */
export const isPhoneComplete = (input: string): boolean => {
  const length = nationalDigits(input).length;
  return length >= 9 && length <= 10;
};

export function toE164(country: PhoneCountryCode, input: string): string {
  const dial = PHONE_COUNTRIES.find((item) => item.code === country)?.dial ?? '';
  return `+${dial}${nationalDigits(input)}`;
}
