import { detectPlatform, isMiniApp } from './platform';

describe('detectPlatform', () => {
  it('определяет обычный веб', () => {
    expect(detectPlatform({}, '')).toBe('web');
  });
  it('определяет Telegram по глобальному объекту', () => {
    expect(detectPlatform({ Telegram: { WebApp: { initData: 'a=1' } } }, '')).toBe('telegram');
  });
  it('определяет Telegram по параметрам запуска', () => {
    expect(detectPlatform({}, '#tgWebAppData=abc&tgWebAppVersion=8')).toBe('telegram');
  });
  it('определяет MAX по window.WebApp и по фрагменту', () => {
    expect(detectPlatform({ WebApp: { initData: 'x' } }, '')).toBe('max');
    expect(detectPlatform({}, '#WebAppData=abc')).toBe('max');
  });
  it('пустой initData не считается мини-приложением', () => {
    expect(detectPlatform({ WebApp: { initData: '' } }, '')).toBe('web');
  });
  it('isMiniApp', () => {
    expect(isMiniApp('web')).toBe(false);
    expect(isMiniApp('max')).toBe(true);
  });
});
