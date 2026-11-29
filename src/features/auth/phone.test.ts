import { isPhoneComplete, toE164 } from './phone';

describe('phone', () => {
  it('проверяет полноту номера', () => {
    expect(isPhoneComplete('900 123-45-67')).toBe(true);
    expect(isPhoneComplete('900 123')).toBe(false);
  });
  it('собирает международный формат', () => {
    expect(toE164('RU', '(900) 123-45-67')).toBe('+79001234567');
    expect(toE164('BY', '29 123 45 67')).toBe('+375291234567');
  });
});
