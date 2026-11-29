import type { LocaleCode, Money, ValueType } from '../api/contracts/index';

export const SUPPORTED_LOCALES: ReadonlyArray<{ code: LocaleCode; label: string; intlLocale: string }> = [
  { code: 'ru', label: 'Русский', intlLocale: 'ru-RU' },
  { code: 'be', label: 'Беларуская', intlLocale: 'be-BY' },
  { code: 'kk', label: 'Қазақша', intlLocale: 'kk-KZ' },
  { code: 'uz', label: 'Oʻzbekcha', intlLocale: 'uz-UZ' },
  { code: 'ky', label: 'Кыргызча', intlLocale: 'ky-KG' },
  { code: 'tg', label: 'Тоҷикӣ', intlLocale: 'tg-TJ' },
  { code: 'hy', label: 'Հայերեն', intlLocale: 'hy-AM' },
  { code: 'az', label: 'Azərbaycan', intlLocale: 'az-AZ' },
];

type Dictionary = Record<string, string>;

const RU_DICT: Dictionary = {
  'app.tagline': 'Всё, что нужно вашему бизнесу',
  'valueType.fact': 'Факт',
  'valueType.calculation': 'Расчёт',
  'valueType.estimate': 'Оценка',
  'valueType.forecast': 'Прогноз, не гарантия',
  'source.whereFrom': 'Откуда эта цифра?',
  'source.prefix': 'Источник',
  'state.loading': 'Загружаем данные раздела…',
  'state.empty': 'Пока нет данных для отображения',
  'state.error': 'Не удалось загрузить данные',
  'state.retry': 'Повторить',
  'state.support': 'Поддержка',
  'state.offline': 'Нет подключения к интернету. Действия сохранены в очередь.',
  'paywall.connect': 'Подключить',
  'paywall.details': 'Подробнее',
  'action.proposeOwn': 'Предложить свой вариант',
  'ai.saveSelected': 'Сохранить как выбранный вариант?',
};

const PARTIAL_LOCALES: Partial<Record<LocaleCode, Dictionary>> = {
  be: {
    'app.tagline': 'Усё, што патрэбна вашаму бізнесу',
    'valueType.fact': 'Факт',
    'valueType.calculation': 'Разлік',
    'valueType.estimate': 'Ацэнка',
    'valueType.forecast': 'Прагноз, не гарантыя',
    'source.whereFrom': 'Адкуль гэта лічба?',
    'action.proposeOwn': 'Прапанаваць свой варыянт',
  },
  kk: {
    'app.tagline': 'Бизнесіңізге қажеттінің бәрі',
    'valueType.fact': 'Факт',
    'valueType.calculation': 'Есептеу',
    'valueType.estimate': 'Бағалау',
    'valueType.forecast': 'Болжам, кепілдік емес',
    'source.whereFrom': 'Бұл сан қайдан алынды?',
    'action.proposeOwn': 'Өз нұсқаңызды ұсыну',
  },
  uz: {
    'app.tagline': 'Biznesingiz uchun kerak boʻlgan hamma narsa',
    'valueType.fact': 'Fakt',
    'valueType.calculation': 'Hisob-kitob',
    'valueType.estimate': 'Baholash',
    'valueType.forecast': 'Prognoz, kafolat emas',
    'source.whereFrom': 'Bu raqam qayerdan olingan?',
    'action.proposeOwn': 'Oʻz variantingizni taklif qilish',
  },
  ky: {
    'app.tagline': 'Бизнесиңизге керектүүнүн баары',
    'source.whereFrom': 'Бул сан кайдан алынды?',
    'action.proposeOwn': 'Өз вариантын сунуштоо',
  },
  tg: {
    'app.tagline': 'Ҳама чизе, ки барои тиҷорати шумо лозим аст',
    'source.whereFrom': 'Ин рақам аз куҷост?',
    'action.proposeOwn': 'Варианти худро пешниҳод кунед',
  },
  hy: {
    'app.tagline': 'Այն ամենը, ինչ անհրաժեշտ է ձեր բիզնեսին',
    'source.whereFrom': 'Որտեղի՞ց է այս թիվը',
    'action.proposeOwn': 'Առաջարկել սեփական տարբերակը',
  },
  az: {
    'app.tagline': 'Biznesiniz üçün lazım olan hər şey',
    'source.whereFrom': 'Bu rəqəm haradandır?',
    'action.proposeOwn': 'Öz variantınızı təklif edin',
  },
};

export function t(locale: LocaleCode, key: string): string {
  return PARTIAL_LOCALES[locale]?.[key] ?? RU_DICT[key] ?? key;
}

export function getIntlLocale(locale: LocaleCode): string {
  return SUPPORTED_LOCALES.find((l) => l.code === locale)?.intlLocale ?? 'ru-RU';
}

export function formatMoney(money: Money, locale: LocaleCode): string {
  const intl = getIntlLocale(locale);
  try {
    return new Intl.NumberFormat(intl, {
      style: 'currency',
      currency: money.currency,
      maximumFractionDigits: 0,
    }).format(money.amount);
  } catch {
    return `${money.amount.toLocaleString('ru-RU')} ${money.currency}`;
  }
}

export function formatDateShort(isoDate: string, locale: LocaleCode): string {
  const intl = getIntlLocale(locale);
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat(intl, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(d);
}

export function valueTypeLabel(type: ValueType, locale: LocaleCode): string {
  return t(locale, `valueType.${type}`);
}
