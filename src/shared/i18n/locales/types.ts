import type { RuResources } from '../ru';

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { -readonly [K in keyof T]: Widen<T[K]> };

type DeepPartial<T> = T extends readonly unknown[] ? T : { [K in keyof T]?: DeepPartial<T[K]> };

/** Язык может переводить только часть ключей: остальное берётся из русского (fallback). */
export type LocaleOverrides = DeepPartial<Widen<RuResources>>;
