import { normalizeHex } from './color';

export const SHAPES = ['square', 'circle', 'diamond', 'star', 'triangle', 'hexagon'] as const;
export type PixelShape = (typeof SHAPES)[number];

/**
 * preserve — keep transparent areas transparent
 * fill     — paint transparent areas with the background colour (white by default)
 * flatten  — composite onto white first, then map *everything* to the palette
 * checker  — checkerboard behind transparent areas
 */
export const BACKGROUNDS = ['preserve', 'fill', 'flatten', 'checker'] as const;
export type BackgroundMode = (typeof BACKGROUNDS)[number];

export const QUALITIES = ['high_fidelity', 'balanced', 'minimal'] as const;
export type PathQuality = (typeof QUALITIES)[number];

export const ANIMATIONS = [
  'static',
  'glitter_pixel',
  'pulse_breathe',
  'pixel_scanline',
  'electric_flicker',
  'cosmic_drift',
] as const;
export type Animation = (typeof ANIMATIONS)[number];

export const GRID_MIN = 8;
export const GRID_MAX = 160;
export const MAX_COLORS = 4;

export interface PixelConfig {
  gridSize: number;
  shape: PixelShape;
  /** Exactly `colorCount` slots; null = cleared slot. */
  palette: (string | null)[];
  colorCount: number;
  background: BackgroundMode;
  /** Used by fill / checker. Defaults to white. */
  backgroundColor: string | null;
  quality: PathQuality;
  animation: Animation;
}

export const DEFAULT_CONFIG: PixelConfig = {
  gridSize: 14,
  shape: 'square',
  palette: ['#FF00EE', '#53BF5A', '#4D4D56', '#CDD0D5'],
  colorCount: 4,
  background: 'preserve',
  backgroundColor: null,
  quality: 'balanced',
  animation: 'static',
};

export type PresetId = 'gameboy' | 'monotone' | 'electric' | 'alien';

export const PRESETS: Record<PresetId, PixelConfig> = {
  gameboy: {
    gridSize: 16,
    shape: 'square',
    palette: ['#9BBC0F', '#8BAC0F', '#306230', '#0F380F'],
    colorCount: 4,
    background: 'fill',
    backgroundColor: '#0F380F',
    quality: 'minimal',
    animation: 'static',
  },
  monotone: {
    gridSize: 14,
    shape: 'square',
    palette: ['#000000', '#FFFFFF'],
    colorCount: 2,
    background: 'preserve',
    backgroundColor: null,
    quality: 'balanced',
    animation: 'static',
  },
  electric: {
    gridSize: 12,
    shape: 'circle',
    palette: ['#00F0FF', '#FF006E', '#8338EC', '#FFBE0B'],
    colorCount: 4,
    background: 'preserve',
    backgroundColor: null,
    quality: 'high_fidelity',
    animation: 'electric_flicker',
  },
  alien: {
    gridSize: 14,
    shape: 'hexagon',
    palette: ['#39FF14', '#B026FF', '#00D9FF', '#FF6B35'],
    colorCount: 4,
    background: 'fill',
    backgroundColor: '#E0F7FF',
    quality: 'balanced',
    animation: 'cosmic_drift',
  },
};

export const clampGrid = (n: number) =>
  Math.max(GRID_MIN, Math.min(GRID_MAX, Math.round(Number.isFinite(n) ? n : DEFAULT_CONFIG.gridSize)));

/** Resize the palette to `count` slots, keeping existing colours and filling new slots from defaults. */
export function resizePalette(palette: (string | null)[], count: number): (string | null)[] {
  const n = Math.max(1, Math.min(MAX_COLORS, Math.round(count)));
  return Array.from({ length: n }, (_, i) =>
    i < palette.length ? palette[i] : (DEFAULT_CONFIG.palette[i] ?? null),
  );
}

/** Colours that are actually set, in #RRGGBB form. */
export function activeColors(config: PixelConfig): string[] {
  return config.palette
    .slice(0, config.colorCount)
    .map((c) => normalizeHex(c))
    .filter((c): c is string => c !== null);
}

export function matchPreset(config: PixelConfig): PresetId | null {
  for (const id of Object.keys(PRESETS) as PresetId[]) {
    const p = PRESETS[id];
    if (
      p.gridSize === config.gridSize &&
      p.shape === config.shape &&
      p.background === config.background &&
      p.animation === config.animation &&
      p.colorCount === config.colorCount &&
      p.palette.every((c, i) => normalizeHex(c) === normalizeHex(config.palette[i]))
    ) {
      return id;
    }
  }
  return null;
}

type Rng = () => number;
const pick = <T,>(rng: Rng, list: readonly T[]): T => list[Math.floor(rng() * list.length) % list.length];

function randomColor(rng: Rng): string {
  const kinds: (() => string)[] = [
    () => `hsl(${Math.floor(rng() * 360)}, ${60 + Math.floor(rng() * 40)}%, ${40 + Math.floor(rng() * 40)}%)`,
    () => `hsl(${Math.floor(rng() * 360)}, 100%, ${70 + Math.floor(rng() * 20)}%)`,
    () => `hsl(${Math.floor(rng() * 360)}, ${40 + Math.floor(rng() * 30)}%, ${70 + Math.floor(rng() * 20)}%)`,
    () => `#${Math.floor(rng() * 0xffffff).toString(16).padStart(6, '0')}`,
    () => pick(rng, ['#FF0040', '#00FF41', '#0080FF', '#FF8000', '#8000FF', '#FFFF00', '#FF0080', '#80FF00']),
  ];
  return normalizeHex(pick(rng, kinds)()) ?? '#FF00EE';
}

/** "Surprise me!" — a random but always-valid configuration. */
export function surpriseConfig(rng: Rng = Math.random): PixelConfig {
  const gridSize = pick(rng, [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 96, 112, 128, 144, 160]);
  const roll = rng();
  let palette: string[];
  if (roll < 0.1) {
    const hue = Math.floor(rng() * 360);
    palette = [20, 40, 60, 80].map((l, i) => normalizeHex(`hsl(${hue}, ${80 - i * 20}%, ${l}%)`)!);
  } else if (roll < 0.15) {
    palette = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00'];
  } else {
    palette = Array.from({ length: 1 + Math.floor(rng() * MAX_COLORS) }, () => randomColor(rng));
  }
  const animated = rng() < 0.7;
  return {
    gridSize,
    shape: pick(rng, ['square', 'circle', 'star', 'triangle', 'hexagon'] as const),
    palette,
    colorCount: palette.length,
    background: pick(rng, BACKGROUNDS),
    backgroundColor: null,
    quality: pick(rng, QUALITIES),
    animation: animated ? pick(rng, ANIMATIONS.slice(1)) : 'static',
  };
}
