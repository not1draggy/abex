/** WCAG 2.1 kontrastné pomery. Používa sa v /styleguide ako dôkaz k §8. */

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance(hex: string): number {
  const h = hex.replace('#', '');
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground);
  const b = relativeLuminance(background);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

export type ContrastVerdict = {
  readonly ratio: number;
  /** ≥ 4.5:1 — bežný text */
  readonly body: boolean;
  /** ≥ 3:1 — veľký text (≥ 24px, alebo ≥ 18.66px pri 600) */
  readonly large: boolean;
};

export function verdict(foreground: string, background: string): ContrastVerdict {
  const ratio = contrastRatio(foreground, background);
  return { ratio, body: ratio >= 4.5, large: ratio >= 3 };
}
