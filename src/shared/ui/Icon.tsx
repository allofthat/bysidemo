const PATHS = {
  home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
  sparkles: 'M11 3l1.8 4.7L17.5 9.5l-4.7 1.8L11 16l-1.8-4.7L4.5 9.5l4.7-1.8z M19 14l.8 2 2 .8-2 .8-.8 2.4-.8-2.4-2-.8 2-.8z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'M6 6l12 12M18 6L6 18',
  'chevron-down': 'M6 9l6 6 6-6',
  'chevron-right': 'M9 6l6 6-6 6',
  'chevron-left': 'M15 6l-6 6 6 6',
  check: 'M5 12.5l4.5 4.5L19 7',
  lock: 'M6 11h12v9H6z M8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  calculator: 'M6 3h12v18H6z M9 7h6 M9 11h.01 M12 11h.01 M15 11h.01 M9 15h.01 M12 15h.01 M15 15h.01',
  approx: 'M5 9c2-2 4-2 6 0s4 2 6 0 M5 15c2-2 4-2 6 0s4 2 6 0',
  chart: 'M4 19V5 M4 19h16 M8 15l3-4 3 2 4-6',
  alert: 'M12 4l9 16H3z M12 10v4 M12 17h.01',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 11v5 M12 8h.01',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
  monitor: 'M3 5h18v11H3z M8 20h8 M12 16v4',
  logout: 'M10 4H5v16h5 M15 8l4 4-4 4 M19 12H9',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0',
  swap: 'M7 7h12l-3-3 M17 17H5l3 3',
  'panel-right': 'M3 5h18v14H3z M15 5v14',
  plus: 'M12 5v14M5 12h14',
  copy: 'M9 9h11v11H9z M5 15V4h11',
  'thumb-up': 'M7 11v9H4v-9z M7 11l4-7c1.5 0 2.5 1 2.2 2.6L12.8 9H19a1.5 1.5 0 0 1 1.5 1.8l-1.4 7.4A2 2 0 0 1 17.2 20H7',
  'thumb-down': 'M7 13V4H4v9z M7 13l4 7c1.5 0 2.5-1 2.2-2.6L12.8 15H19a1.5 1.5 0 0 0 1.5-1.8l-1.4-7.4A2 2 0 0 0 17.2 4H7',
  send: 'M21 3L10 14 M21 3l-7 18-4-8-8-4z',
  refresh: 'M20 11a8 8 0 0 0-14.5-4.5L4 8 M4 4v4h4 M4 13a8 8 0 0 0 14.5 4.5L20 16 M20 20v-4h-4',
  'arrow-up': 'M12 19V5M6 11l6-6 6 6',
  'arrow-down': 'M12 5v14M6 13l6 6 6-6',
  sliders: 'M4 7h10 M18 7h2 M4 17h2 M10 17h10 M14 4v6 M6 14v6',
  offline: 'M3 3l18 18 M8.5 8.5a10 10 0 0 0-4.5 3 M12 17.5h.01 M9.5 14.5a5 5 0 0 1 2.5-1.3 M16 11a10 10 0 0 1 4 2.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  more: 'M5 12h.01 M12 12h.01 M19 12h.01',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14',
  'check-square': 'M4 5h16v14H4z M8 12l3 3 5-6',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  rocket: 'M5 19c1-4 3-6 5-7 M14 4c4 0 6 2 6 6-2 4-5 7-9 8l-5-5c1-4 4-7 8-9z M15 9h.01',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.5a3.5 3.5 0 0 1 0 6.5 M18 14a6.5 6.5 0 0 1 3.5 6',
  megaphone: 'M4 10v4h3l8 4V6L7 10z M18 9a4 4 0 0 1 0 6',
  trend: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
  coins: 'M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3z M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5 M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
  grid: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h11',
  chat: 'M4 5h16v11H9l-5 4z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4',
} as const;

export type IconName = keyof typeof PATHS;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

/** Декоративная иконка: подпись для экранных дикторов задаёт кнопка или текст рядом (ТЗ М00.9). */
export function Icon({ name, size = 20, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
