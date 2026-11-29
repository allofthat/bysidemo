import { useEffect, useState } from 'react';

/** Обратный отсчёт в секундах (таймер повторной отправки кода, ТЗ М01.1). */
export function useCountdown(): [number, (seconds: number) => void] {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (left <= 0) return;
    const id = setTimeout(() => setLeft((value) => value - 1), 1000);
    return () => clearTimeout(id);
  }, [left]);
  return [left, setLeft];
}
