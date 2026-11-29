import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { UseQueryResult } from '@tanstack/react-query';
import { useFormat } from '@/shared/i18n/format';
import { Banner } from './Banner';
import { ErrorState } from './ErrorState';
import { useOnline } from './useOnline';

interface AsyncBoundaryProps<T> {
  query: UseQueryResult<T>;
  /** Заглушка в форме будущего контента. */
  skeleton: ReactNode;
  /** Когда данные считаются пустыми. */
  isEmpty?: (data: T) => boolean;
  /** Что показать при пустых данных (обычно EmptyState). */
  empty?: ReactNode;
  /** Дата актуальности, если сервер отдаёт сохранённые данные при недоступном источнике. */
  staleAsOf?: (data: T) => string | undefined;
  children: (data: T) => ReactNode;
}

/**
 * Единое место, где реализованы состояния блока данных из ТЗ М00.4:
 * загрузка, пусто, ошибка, источник недоступен, офлайн.
 * («Нет доступа (платная функция)» приходит данными и рисуется PaywallLock самим экраном.)
 */
export function AsyncBoundary<T>({ query, skeleton, isEmpty, empty, staleAsOf, children }: AsyncBoundaryProps<T>) {
  const { t } = useTranslation();
  const format = useFormat();
  const online = useOnline();

  if (query.isPending) return <div aria-busy="true" aria-label={t('common.loading')}>{skeleton}</div>;
  if (query.isError && query.data === undefined) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }

  const data = query.data as T;
  const stale = staleAsOf?.(data);
  return (
    <>
      {!online && <Banner tone="warning" icon="offline">{t('states.offline')}</Banner>}
      {stale && <Banner tone="warning" icon="clock">{`${t('states.staleAsOf', { date: format.date(stale) })}. ${t('states.staleHint')}`}</Banner>}
      {isEmpty?.(data) ? empty : children(data)}
    </>
  );
}
