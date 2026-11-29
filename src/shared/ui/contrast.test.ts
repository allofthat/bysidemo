import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** ТЗ М00.7: контраст текста не ниже WCAG AA (4.5:1). */
function parse(block: string): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const match of block.matchAll(/--(c-[a-z0-9-]+):\s*(#[0-9a-f]{6})/gi)) vars[match[1] as string] = match[2] as string;
  return vars;
}

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
};

const css = readFileSync(join(process.cwd(), 'src/shared/ui/tokens.css'), 'utf8');
const split = css.indexOf(":root[data-theme='light']");
const dark = parse(css.slice(css.indexOf(":root,\n:root[data-theme='dark']"), split));
const light = parse(css.slice(split));

const PAIRS: Array<[string, string]> = [
  ['c-text', 'c-bg'],
  ['c-text', 'c-surface'],
  ['c-text', 'c-surface-2'],
  ['c-text-muted', 'c-surface'],
  ['c-text-muted', 'c-surface-2'],
  ['c-text-muted', 'c-bg'],
  ['c-on-fill', 'c-fill'],
  ['c-on-fill', 'c-fill-hover'],
  ['c-primary', 'c-bg'],
  ['c-primary', 'c-surface-2'],
  ['c-primary', 'c-primary-soft'],
  ['c-on-primary-soft', 'c-primary-soft'],
  ['c-primary', 'c-surface'],
  ['c-success', 'c-success-soft'],
  ['c-warning', 'c-warning-soft'],
  ['c-danger', 'c-danger-soft'],
  ['c-info', 'c-info-soft'],
  ['c-surface', 'c-danger'],
  ['c-text', 'c-warning-soft'],
  ['c-success', 'c-surface'],
  ['c-warning', 'c-surface'],
  ['c-info', 'c-surface'],
];

describe.each([
  ['светлая', light],
  ['тёмная', dark],
])('контраст, %s тема', (_name, vars) => {
  it.each(PAIRS)('%s на %s ≥ 4.5', (fg, bg) => {
    expect(vars[fg], fg).toBeDefined();
    expect(vars[bg], bg).toBeDefined();
    expect(ratio(vars[fg] as string, vars[bg] as string)).toBeGreaterThanOrEqual(4.5);
  });
});
