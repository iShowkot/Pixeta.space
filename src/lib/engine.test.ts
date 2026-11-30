import { describe, expect, it } from 'vitest';
import { contrastRatio, normalizeHex, parseColor } from './color';
import { DEFAULT_CONFIG, PRESETS, activeColors, matchPreset, resizePalette, surpriseConfig, type PixelConfig } from './config';
import { exportSizeLabel, resolveSize, baseName } from './export';
import { ALPHA_THRESHOLD, gridDimensions, makePaletteMapper, quantize, type PixelGrid } from './quantize';
import { animationCss, gridToSvg } from './svg';

const cfg = (over: Partial<PixelConfig> = {}): PixelConfig => ({ ...DEFAULT_CONFIG, ...over });

function grid(width: number, height: number, pixels: [number, number, number, number][]): PixelGrid {
  return { width, height, data: new Uint8ClampedArray(pixels.flat()) };
}
const px = (g: PixelGrid, i: number) => Array.from(g.data.slice(i * 4, i * 4 + 4));

describe('parseColor', () => {
  it('reads every colour format the app produces', () => {
    expect(parseColor('#fff')).toEqual([255, 255, 255]);
    expect(parseColor('#53BF5A')).toEqual([83, 191, 90]);
    expect(parseColor('#53bf5aff')).toEqual([83, 191, 90]);
    expect(parseColor('rgb(10, 20, 30)')).toEqual([10, 20, 30]);
    expect(parseColor('rgba(10 20 30 / 50%)')).toEqual([10, 20, 30]);
    expect(parseColor('hsl(120, 100%, 50%)')).toEqual([0, 255, 0]);
    expect(parseColor('hsl(210.5, 40.2%, 60.7%)')).not.toBeNull();
  });
  it('rejects garbage instead of returning black', () => {
    expect(parseColor('nope')).toBeNull();
    expect(parseColor('#12')).toBeNull();
    expect(parseColor(null)).toBeNull();
  });
  it('normalises to upper-case hex', () => {
    expect(normalizeHex('hsl(0, 100%, 50%)')).toBe('#FF0000');
  });
});

describe('config', () => {
  it('resizes the palette with the colour count (audit 2.7)', () => {
    expect(resizePalette(['#000000', '#FFFFFF', '#FF0000', '#00FF00'], 2)).toEqual(['#000000', '#FFFFFF']);
    expect(resizePalette(['#000000'], 3)).toEqual(['#000000', DEFAULT_CONFIG.palette[1], DEFAULT_CONFIG.palette[2]]);
    expect(resizePalette([], 9)).toHaveLength(4);
  });
  it('ignores cleared slots and slots past the colour count', () => {
    expect(activeColors(cfg({ palette: ['#000000', null, '#ffffff', '#ff0000'], colorCount: 3 }))).toEqual(['#000000', '#FFFFFF']);
  });
  it('recognises presets', () => {
    expect(matchPreset(PRESETS.gameboy)).toBe('gameboy');
    expect(matchPreset({ ...PRESETS.gameboy, gridSize: 20 })).toBeNull();
  });
  it('surprise always produces a valid hex palette (colour picker can read it)', () => {
    let seed = 1;
    const rng = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 300; i++) {
      const c = surpriseConfig(rng);
      expect(c.palette).toHaveLength(c.colorCount);
      c.palette.forEach((hex) => expect(hex).toMatch(/^#[0-9A-F]{6}$/));
      expect(c.gridSize).toBeGreaterThanOrEqual(8);
      expect(c.gridSize).toBeLessThanOrEqual(160);
    }
  });
});

describe('palette mapping', () => {
  it('keeps the classic 4-colour brightness bands', () => {
    const map = makePaletteMapper(['#FF00EE', '#53BF5A', '#4D4D56', '#CDD0D5']);
    expect(map([10, 10, 10])).toEqual([0x4d, 0x4d, 0x56]); // < 0.15 → darkest
    expect(map([90, 90, 90])).toEqual([0xff, 0x00, 0xee]); // 0.15–0.4
    expect(map([140, 140, 140])).toEqual([0x53, 0xbf, 0x5a]); // 0.4–0.7
    expect(map([250, 250, 250])).toEqual([0xcd, 0xd0, 0xd5]); // brightest
  });
  it('maps 2 colours on the 0.45 threshold', () => {
    const map = makePaletteMapper(['#FFFFFF', '#000000']);
    expect(map([100, 100, 100])).toEqual([0, 0, 0]);
    expect(map([130, 130, 130])).toEqual([255, 255, 255]);
  });
  it('an empty palette keeps the original colours instead of crashing (audit 3.2)', () => {
    expect(makePaletteMapper([])([12, 34, 56])).toEqual([12, 34, 56]);
  });
});

describe('quantize', () => {
  const src = grid(3, 1, [
    [0, 0, 0, 255], // ink
    [200, 50, 50, 40], // faint fringe
    [0, 0, 0, 0], // empty
  ]);

  it('never leaks unquantized fringe pixels (audit 3.3)', () => {
    const out = quantize(src, cfg({ palette: ['#000000', '#FFFFFF'], colorCount: 2 }));
    expect(px(out, 0)).toEqual([0, 0, 0, 255]);
    expect(px(out, 1)).toEqual([0, 0, 0, 0]);
    expect(px(out, 2)).toEqual([0, 0, 0, 0]);
  });

  it('fill paints the background without recolouring it (audit 3.4)', () => {
    const out = quantize(src, { ...PRESETS.alien });
    expect(px(out, 2)).toEqual([0xe0, 0xf7, 0xff, 255]);
  });

  it('fill defaults to white', () => {
    const out = quantize(src, cfg({ background: 'fill', backgroundColor: null }));
    expect(px(out, 2)).toEqual([255, 255, 255, 255]);
  });

  it('flatten makes everything opaque and on-palette (audit 3.5)', () => {
    const palette = ['#000000', '#FFFFFF'];
    const out = quantize(src, cfg({ palette, colorCount: 2, background: 'flatten' }));
    for (let i = 0; i < 3; i++) {
      const [r, g, b, a] = px(out, i);
      expect(a).toBe(255);
      expect(palette.map((h) => parseColor(h)!.join())).toContain([r, g, b].join());
    }
  });

  it('checker alternates on transparent cells only', () => {
    const empty = grid(2, 1, [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ]);
    const out = quantize(empty, cfg({ background: 'checker' }));
    expect(px(out, 0)).not.toEqual(px(out, 1));
  });

  it('treats alpha at the threshold as ink', () => {
    const edge = grid(1, 1, [[0, 0, 0, ALPHA_THRESHOLD]]);
    expect(px(quantize(edge, cfg()), 0)[3]).toBe(255);
  });

  it('only outputs palette colours for opaque pixels', () => {
    const noisy = grid(16, 1, Array.from({ length: 16 }, (_, i) => [i * 16, 255 - i * 16, (i * 37) % 256, 255] as [number, number, number, number]));
    const out = quantize(noisy, cfg());
    const allowed = new Set(DEFAULT_CONFIG.palette.map((h) => parseColor(h)!.join()));
    for (let i = 0; i < 16; i++) expect(allowed.has(px(out, i).slice(0, 3).join())).toBe(true);
  });
});

describe('gridDimensions', () => {
  it('keeps aspect ratio with the longest side = grid size', () => {
    expect(gridDimensions(200, 100, 14)).toEqual({ width: 14, height: 7 });
    expect(gridDimensions(100, 400, 16)).toEqual({ width: 4, height: 16 });
  });
  it('never produces a zero or NaN dimension (audit 3.1)', () => {
    expect(gridDimensions(0, 0, 14)).toEqual({ width: 14, height: 14 });
    expect(gridDimensions(5000, 1, 8)).toEqual({ width: 8, height: 1 });
    expect(gridDimensions(NaN, 10, 8).width).toBeGreaterThan(0);
  });
});

describe('SVG export', () => {
  const art = grid(2, 2, [
    [0, 0, 0, 255],
    [0, 0, 0, 255],
    [0, 0, 0, 0],
    [255, 0, 0, 255],
  ]);
  it('produces a sized, titled document in grid units', () => {
    const svg = gridToSvg(art, cfg(), { size: 512 });
    expect(svg).toContain('width="512" height="512" viewBox="0 0 2 2"');
    expect(svg).toContain('<title>');
    expect(svg).not.toContain('rgba(');
  });
  it('merges horizontal runs of squares', () => {
    const svg = gridToSvg(art, cfg(), { size: 64 });
    expect(svg).toContain('<rect x="0" y="0" width="2" height="1" fill="#000000"/>');
    expect(svg.match(/<rect/g)).toHaveLength(2);
  });
  it('writes every shape', () => {
    for (const shape of ['circle', 'diamond', 'star', 'triangle', 'hexagon'] as const) {
      const svg = gridToSvg(art, cfg({ shape }), { size: 64 });
      expect(svg).toMatch(shape === 'circle' ? /<circle/ : /<polygon/);
    }
  });
  it('path quality controls precision', () => {
    const hi = gridToSvg(art, cfg({ shape: 'hexagon', quality: 'high_fidelity' }), { size: 64 });
    const lo = gridToSvg(art, cfg({ shape: 'hexagon', quality: 'minimal' }), { size: 64 });
    expect(lo.length).toBeLessThan(hi.length);
  });
  it('animations respect reduced motion and never strobe (audit 6.3)', () => {
    for (const a of ['glitter_pixel', 'pulse_breathe', 'pixel_scanline', 'electric_flicker', 'cosmic_drift'] as const) {
      const css = animationCss(a);
      expect(css).toContain('prefers-reduced-motion');
      for (const [, secs] of css.matchAll(/infinite|(\d*\.?\d+)s (?:ease|linear)/g)) {
        if (secs) expect(Number(secs)).toBeGreaterThanOrEqual(1);
      }
    }
  });
});

describe('export helpers', () => {
  it('resolves sizes', () => {
    expect(resolveSize(128, 10, 10)).toBe(128);
    expect(resolveSize('original', 24, 12)).toBe(24);
    expect(resolveSize('original', 9000, 10)).toBe(4096);
    expect(resolveSize('original', 4, 4)).toBe(16);
    expect(exportSizeLabel('original')).toBe('Original Size');
  });
  it('builds safe file names', () => {
    expect(baseName('My Icon (1).svg')).toBe('My-Icon-1-pixel');
    expect(baseName(undefined)).toBe('pixeta-pixel');
  });
});

describe('UI colour tokens meet WCAG AA 4.5:1 (audit 6.5)', () => {
  const pairs: [string, string, string][] = [
    ['label text', '#CDD0D5', '#4D4D56'],
    ['label text on hover', '#CDD0D5', '#55555D'],
    ['hover accent text', '#4DFF4C', '#55555D'],
    ['active text on green', '#192123', '#53BF5A'],
    ['grid value', '#6EDC74', '#4D4D56'],
    ['surprise text', '#FFA6F6', '#4D4D56'],
    ['surprise text on hover', '#FFC2F9', '#55555D'],
    ['info text', '#8A8A8A', '#000000'],
    ['toast text', '#4DFF4C', '#192123'],
    ['dropdown items', '#CDD0D5', '#4D4D56'],
    ['modal text', '#FFFFFF', '#192123'],
  ];
  it.each(pairs)('%s', (_name, fg, bg) => {
    expect(contrastRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});
