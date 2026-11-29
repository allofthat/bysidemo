import { resolveTheme } from './theme';

describe('resolveTheme', () => {
  it('следует системной теме', () => {
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });
  it('явный выбор приоритетнее системного', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });
});
