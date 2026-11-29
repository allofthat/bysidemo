import type { LocaleCode } from './common';

export type AuthProviderId = 'phone_sms' | 't_id' | 'sber_id' | 'telegram' | 'max';

/**
 * Серверная конфигурация клиента: всё, что меняется в админ-панели (ТЗ М41) без релиза.
 * Цены и лимиты сюда намеренно не входят: они зависят от профиля и региона и приходят
 * в EntitlementsDto (ТЗ М44: «цены в валюте страны профиля по региональному прайсу»).
 */
export interface ServerConfigDTO {
  configVersion: string;
  /** Языки интерфейса; новые добавляются без изменения экранов (ТЗ М44). */
  locales: LocaleCode[];
  /** Провайдеры входа; интерфейс показывает только поддерживаемые им (ТЗ М01.1). */
  authProviders: AuthProviderId[];
  features: {
    /** Модуль клиентской базы партнёра: пока выключен, его элементы не показываются (ТЗ М42). */
    partnerClientBase: boolean;
    /** Автономные режимы ИИ-сотрудников (ТЗ М34, ограничены подросткам по М01.7). */
    aiEmployeesAutonomous: boolean;
  };
}
