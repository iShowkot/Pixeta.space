export type RGB = readonly [number, number, number];

const clamp255 = (n: number) => Math.max(0, Math.min(255, Math.round(n)));

function hslToRgb(h: number, s: number, l: number): RGB {
  const hue = (((h % 360) + 360) % 360) / 360;
  const sat = Math.max(0, Math.min(1, s));
  const lig = Math.max(0, Math.min(1, l));
  if (sat === 0) {
    const v = clamp255(lig * 255);
    return [v, v, v];
  }
  const q = lig < 0.5 ? lig * (1 + sat) : lig + sat - lig * sat;
  const p = 2 * lig - q;
  const channel = (t: number) => {
    let x = t;
    if (x < 0) x += 1;
    if (x > 1) x -= 1;
    if (x < 1 / 6) return p + (q - p) * 6 * x;
    if (x < 1 / 2) return q;
    if (x < 2 / 3) return p + (q - p) * (2 / 3 - x) * 6;
    return p;
  };
  return [
    clamp255(channel(hue + 1 / 3) * 255),
    clamp255(channel(hue) * 255),
    clamp255(channel(hue - 1 / 3) * 255),
  ];
}

/**
 * Parse #rgb, #rrggbb, #rrggbbaa, rgb()/rgba() and hsl()/hsla() into RGB.
 * Returns null for anything it cannot read, so callers can skip bad input
 * instead of silently painting black.
 */
export function parseColor(input: string | null | undefined): RGB | null {
  if (!input) return null;
  const value = input.trim().toLowerCase();

  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(value);
  if (hex) {
    let digits = hex[1];
    if (digits.length <= 4) digits = digits.split('').map((d) => d + d).join('');
    return [
      parseInt(digits.slice(0, 2), 16),
      parseInt(digits.slice(2, 4), 16),
      parseInt(digits.slice(4, 6), 16),
    ];
  }

  const fn = /^(rgba?|hsla?)\(([^)]*)\)$/.exec(value);
  if (!fn) return null;
  const parts = fn[2].split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3) return null;
  const num = (s: string) => parseFloat(s);
  if (parts.slice(0, 3).some((s) => Number.isNaN(num(s)))) return null;

  if (fn[1].startsWith('rgb')) {
    const ch = (s: string) => (s.endsWith('%') ? (num(s) / 100) * 255 : num(s));
    return [clamp255(ch(parts[0])), clamp255(ch(parts[1])), clamp255(ch(parts[2]))];
  }
  const pct = (s: string) => num(s) / (s.endsWith('%') || num(s) > 1 ? 100 : 1);
  return hslToRgb(num(parts[0]), pct(parts[1]), pct(parts[2]));
}

export function toHex([r, g, b]: RGB): string {
  return `#${[r, g, b].map((c) => clamp255(c).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

/** Normalise any supported colour string to #RRGGBB (or null if unreadable). */
export function normalizeHex(input: string | null | undefined): string | null {
  const rgb = parseColor(input);
  return rgb ? toHex(rgb) : null;
}

/** Perceived brightness 0..1 (Rec. 601). Used to map pixels onto the palette. */
export function brightness([r, g, b]: RGB): number {
  return (r * 0.299 + g * 0.587 + b * 0.114) / 255;
}

/** WCAG relative luminance 0..1. */
export function relativeLuminance([r, g, b]: RGB): number {
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(a: string, b: string): number {
  const ca = parseColor(a);
  const cb = parseColor(b);
  if (!ca || !cb) return 1;
  const [hi, lo] = [relativeLuminance(ca), relativeLuminance(cb)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export interface HSV {
  h: number;
  s: number;
  v: number;
}

export function rgbToHsv([r, g, b]: RGB): HSV {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
  }
  h *= 60;
  if (h < 0) h += 360;
  return { h, s: max === 0 ? 0 : (d / max) * 100, v: max * 100 };
}

export function hsvToRgb({ h, s, v }: HSV): RGB {
  const sat = s / 100;
  const val = v / 100;
  const c = val * sat;
  const hh = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hh % 2) - 1));
  const m = val - c;
  const [r, g, b] =
    hh < 1 ? [c, x, 0] : hh < 2 ? [x, c, 0] : hh < 3 ? [0, c, x] : hh < 4 ? [0, x, c] : hh < 5 ? [x, 0, c] : [c, 0, x];
  return [clamp255((r + m) * 255), clamp255((g + m) * 255), clamp255((b + m) * 255)];
}
