/** Инициалы для аватара: до двух первых букв слов имени. */
export function initials(name: string): string {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => [...word].find((ch) => /\p{L}/u.test(ch)) ?? '')
    .join('');
  return [...letters].slice(0, 2).join('').toUpperCase();
}
