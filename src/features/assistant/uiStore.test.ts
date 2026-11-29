import { ASSISTANT_MAX_WIDTH, ASSISTANT_MIN_WIDTH, clampWidth } from './uiStore';

describe('clampWidth', () => {
  it('ограничивает ширину панели', () => {
    expect(clampWidth(10)).toBe(ASSISTANT_MIN_WIDTH);
    expect(clampWidth(9999)).toBe(ASSISTANT_MAX_WIDTH);
    expect(clampWidth(333.4)).toBe(333);
  });
});
