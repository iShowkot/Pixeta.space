import { brightness, parseColor, type RGB } from './color';
import { activeColors, type PixelConfig } from './config';

/** A grid of RGBA pixels. Same layout as ImageData, but usable outside the browser. */
export interface PixelGrid {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

/** Pixels at or above this alpha count as "ink"; anything fainter is background. */
export const ALPHA_THRESHOLD = 128;

const WHITE: RGB = [255, 255, 255];
const CHECKER_LIGHT: RGB = [255, 255, 255];
const CHECKER_DARK_DEFAULT: RGB = [205, 208, 213]; // #CDD0D5

/**
 * Brightness cut-offs (dark → light) for each palette size. The 2/3/4-colour
 * values are the ones Pixeta has always used, so results keep their look.
 */
function thresholdsFor(n: number): number[] {
  if (n === 2) return [0.45];
  if (n === 3) return [0.33, 0.66];
  if (n === 4) return [0.15, 0.4, 0.7];
  return Array.from({ length: n - 1 }, (_, i) => (i + 1) / n);
}

/** Build a mapper from a source colour to a palette colour. */
export function makePaletteMapper(colors: string[]): (rgb: RGB) => RGB {
  const palette = colors.map(parseColor).filter((c): c is RGB => c !== null);
  if (palette.length === 0) return (rgb) => rgb; // nothing selected → keep original colours
  if (palette.length === 1) return () => palette[0];
  // Darkest first so band i maps to palette[i].
  const sorted = [...palette].sort((a, b) => brightness(a) - brightness(b));
  const cuts = thresholdsFor(sorted.length);
  return (rgb) => {
    const lum = brightness(rgb);
    let band = 0;
    while (band < cuts.length && lum >= cuts[band]) band++;
    return sorted[band];
  };
}

export function quantize(source: PixelGrid, config: PixelConfig): PixelGrid {
  const { width, height } = source;
  const src = source.data;
  const out = new Uint8ClampedArray(src.length);
  const map = makePaletteMapper(activeColors(config));
  const bg = parseColor(config.backgroundColor) ?? WHITE;
  const checkerDark = parseColor(config.backgroundColor) ?? CHECKER_DARK_DEFAULT;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const a = src[i + 3];
      let rgb: RGB = [src[i], src[i + 1], src[i + 2]];
      let ink = a >= ALPHA_THRESHOLD;

      if (config.background === 'flatten') {
        // Composite onto white, then everything is ink.
        const t = a / 255;
        rgb = [rgb[0] * t + 255 * (1 - t), rgb[1] * t + 255 * (1 - t), rgb[2] * t + 255 * (1 - t)];
        ink = true;
      }

      if (ink) {
        const [r, g, b] = map(rgb);
        out[i] = r;
        out[i + 1] = g;
        out[i + 2] = b;
        out[i + 3] = 255;
        continue;
      }

      // Background pixel — never run through the palette.
      let fill: RGB | null = null;
      if (config.background === 'fill') fill = bg;
      else if (config.background === 'checker') fill = (x + y) % 2 === 0 ? checkerDark : CHECKER_LIGHT;

      if (fill) {
        out[i] = fill[0];
        out[i + 1] = fill[1];
        out[i + 2] = fill[2];
        out[i + 3] = 255;
      } // else stays fully transparent (0,0,0,0)
    }
  }

  return { width, height, data: out };
}

/** Grid dimensions for a source of the given size, longest side = gridSize. */
export function gridDimensions(srcWidth: number, srcHeight: number, gridSize: number) {
  const w = srcWidth > 0 && Number.isFinite(srcWidth) ? srcWidth : 1;
  const h = srcHeight > 0 && Number.isFinite(srcHeight) ? srcHeight : 1;
  if (w >= h) return { width: gridSize, height: Math.max(1, Math.round((gridSize * h) / w)) };
  return { width: Math.max(1, Math.round((gridSize * w) / h)), height: gridSize };
}

/** True when at least one pixel is visible. */
export function hasInk(grid: PixelGrid): boolean {
  for (let i = 3; i < grid.data.length; i += 4) if (grid.data[i] > 0) return true;
  return false;
}
