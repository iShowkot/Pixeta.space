import { toHex } from './color';
import type { Animation, PathQuality, PixelConfig } from './config';
import type { PixelGrid } from './quantize';
import { unitShape } from './shapes';

const DECIMALS: Record<PathQuality, number> = { high_fidelity: 3, balanced: 2, minimal: 1 };

function fmt(n: number, decimals: number): string {
  const s = n.toFixed(decimals);
  return s.includes('.') ? s.replace(/\.?0+$/, '') : s;
}

/** Which animation class (if any) a pixel gets. Deterministic so exports are stable. */
export function animationClass(animation: Animation, x: number, y: number): string | null {
  switch (animation) {
    case 'static':
      return null;
    case 'glitter_pixel':
      return (x * 7 + y * 13) % 100 < 15 ? 'px-glitter' : null;
    case 'pulse_breathe':
      return 'px-pulse';
    case 'pixel_scanline':
      return `px-scan${y % 5}`;
    case 'electric_flicker':
      return (x * 11 + y * 17) % 100 < 20 ? 'px-flicker' : null;
    case 'cosmic_drift':
      return `px-drift${(x + y) % 4}`;
  }
}

/**
 * CSS for animated SVG exports. Every effect changes at most once per second
 * with modest opacity steps (WCAG 2.3.1), and stops for reduced-motion users.
 */
export function animationCss(animation: Animation): string {
  const base = 'transform-box:fill-box;transform-origin:center;';
  const reduce = '@media (prefers-reduced-motion:reduce){[class^="px-"]{animation:none!important}}';
  switch (animation) {
    case 'static':
      return '';
    case 'glitter_pixel':
      return `@keyframes px-glitter{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(1.1)}}.px-glitter{${base}animation:px-glitter 2s ease-in-out infinite}${reduce}`;
    case 'pulse_breathe':
      return `@keyframes px-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.7;transform:scale(.92)}}.px-pulse{${base}animation:px-pulse 3s ease-in-out infinite}${reduce}`;
    case 'pixel_scanline':
      return (
        '@keyframes px-scan{0%,100%{opacity:1}50%{opacity:.5}}' +
        [0, 1, 2, 3, 4].map((i) => `.px-scan${i}{animation:px-scan 2s ease-in-out ${i * 0.4}s infinite}`).join('') +
        reduce
      );
    case 'electric_flicker':
      return `@keyframes px-flicker{0%,100%{opacity:1}45%{opacity:1}50%{opacity:.6}55%{opacity:1}}.px-flicker{animation:px-flicker 1.6s ease-in-out infinite}${reduce}`;
    case 'cosmic_drift':
      return (
        '@keyframes px-drift{0%,100%{transform:translate(0,0);opacity:1}50%{transform:translate(.15px,-.15px);opacity:.85}}' +
        [0, 1, 2, 3].map((i) => `.px-drift${i}{${base}animation:px-drift 4s ease-in-out ${i}s infinite}`).join('') +
        reduce
      );
  }
}

export interface SvgOptions {
  /** Longest side of the output, in px. */
  size: number;
  title?: string;
}

/** Serialise a quantized grid to a standalone SVG document. */
export function gridToSvg(grid: PixelGrid, config: PixelConfig, { size, title = 'Pixel art made with Pixeta' }: SvgOptions): string {
  const { width, height, data } = grid;
  const d = DECIMALS[config.quality];
  const scale = size / Math.max(width, height);
  const outW = Math.round(width * scale);
  const outH = Math.round(height * scale);
  const geometry = unitShape(config.shape);
  const animated = config.animation !== 'static';
  const nodes: string[] = [];

  const fillAttr = (i: number) => {
    const hex = toHex([data[i], data[i + 1], data[i + 2]]);
    const a = data[i + 3];
    return a === 255 ? `fill="${hex}"` : `fill="${hex}" fill-opacity="${fmt(a / 255, 3)}"`;
  };

  for (let y = 0; y < height; y++) {
    let x = 0;
    while (x < width) {
      const i = (y * width + x) * 4;
      if (data[i + 3] === 0) {
        x++;
        continue;
      }
      const cls = animationClass(config.animation, x, y);
      const clsAttr = cls ? ` class="${cls}"` : '';

      if (geometry.kind === 'rect') {
        // Merge horizontal runs of identical squares when nothing is animated per-pixel.
        let run = 1;
        if (!animated) {
          while (x + run < width) {
            const j = (y * width + x + run) * 4;
            if (data[j] !== data[i] || data[j + 1] !== data[i + 1] || data[j + 2] !== data[i + 2] || data[j + 3] !== data[i + 3]) break;
            run++;
          }
        }
        nodes.push(`<rect x="${x}" y="${y}" width="${run}" height="1" ${fillAttr(i)}${clsAttr}/>`);
        x += run;
        continue;
      }

      if (geometry.kind === 'circle') {
        nodes.push(
          `<circle cx="${fmt(x + geometry.cx, d)}" cy="${fmt(y + geometry.cy, d)}" r="${fmt(geometry.r, d)}" ${fillAttr(i)}${clsAttr}/>`,
        );
      } else {
        const pts = geometry.points.map(([px, py]) => `${fmt(x + px, d)},${fmt(y + py, d)}`).join(' ');
        nodes.push(`<polygon points="${pts}" ${fillAttr(i)}${clsAttr}/>`);
      }
      x++;
    }
  }

  const css = animationCss(config.animation);
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="0 0 ${width} ${height}"${geometry.kind === 'rect' ? ' shape-rendering="crispEdges"' : ''} role="img">`,
    `<title>${esc(title)}</title>`,
    css ? `<style>${css}</style>` : '',
    ...nodes,
    '</svg>',
  ]
    .filter(Boolean)
    .join('\n');
}
