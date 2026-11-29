import { initials } from './initials';

describe('initials', () => {
  it('берёт первые буквы слов', () => {
    expect(initials('Демо-пользователь')).toBe('Д');
    expect(initials('Мария Ким')).toBe('МК');
    expect(initials('  ')).toBe('');
  });
});
