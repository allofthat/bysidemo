/**
 * Платформа запуска (ТЗ М00.1). Одна кодовая база обслуживает веб и оба мини-приложения.
 * Признаки взяты из документации:
 *  - Telegram: window.Telegram.WebApp.initData, параметр tgWebAppData во фрагменте URL;
 *  - MAX: window.WebApp.initData, параметр WebAppData во фрагменте URL (dev.max.ru/docs/webapps).
 */
export type Platform = 'web' | 'telegram' | 'max';

interface BridgeLike {
  initData?: unknown;
}

interface PlatformWindow {
  Telegram?: { WebApp?: BridgeLike };
  WebApp?: BridgeLike;
}

const hasInitData = (bridge: BridgeLike | undefined): boolean =>
  typeof bridge?.initData === 'string' && bridge.initData.length > 0;

export function detectPlatform(
  win: PlatformWindow = window as unknown as PlatformWindow,
  hash: string = window.location.hash,
): Platform {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  if (hasInitData(win.Telegram?.WebApp) || params.has('tgWebAppData')) return 'telegram';
  if (hasInitData(win.WebApp) || params.has('WebAppData')) return 'max';
  return 'web';
}

export const isMiniApp = (platform: Platform): boolean => platform !== 'web';
