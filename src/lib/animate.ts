import type { Animation } from './config';

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Source = CanvasImageSource & { width: number; height: number };

/** Loop length in seconds. Everything below is periodic in this so GIFs loop seamlessly. */
export const ANIMATION_PERIOD: Record<Animation, number> = {
  static: 1,
  glitter_pixel: 2,
  pulse_breathe: 3,
  pixel_scanline: 3,
  electric_flicker: 1.6,
  cosmic_drift: 4,
};

/** Small deterministic hash → 0..1, so frames are reproducible (no Math.random). */
function rand(seed: number): number {
  let x = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

/**
 * Draw `base` (already rendered pixel art, same size as the target area)
 * with the chosen ambient animation at time `t` seconds.
 * `w`/`h` is the drawing area; `unit` is roughly one pixel cell, for particle sizes.
 */
export function paintFrame(ctx: Ctx, base: Source, animation: Animation, t: number, w: number, h: number, unit: number) {
  const P = ANIMATION_PERIOD[animation];
  const phase = ((t % P) + P) % P / P; // 0..1
  const wave = (k = 1, offset = 0) => Math.sin((phase * k + offset) * Math.PI * 2);
  ctx.save();

  switch (animation) {
    case 'static':
      ctx.drawImage(base, 0, 0, w, h);
      break;

    case 'glitter_pixel': {
      ctx.drawImage(base, 0, 0, w, h);
      const slot = Math.floor(phase * 8); // new sparkle positions 4× a second
      const size = Math.max(2, unit * 0.35);
      for (let i = 0; i < 14; i++) {
        const alpha = 0.5 + 0.5 * wave(1, i / 14);
        ctx.fillStyle = `rgba(255,255,255,${(alpha * 0.55).toFixed(3)})`;
        ctx.fillRect(rand(slot * 97 + i * 2) * w, rand(slot * 97 + i * 2 + 1) * h, size, size);
      }
      break;
    }

    case 'pulse_breathe': {
      const s = 0.96 + 0.04 * (0.5 + 0.5 * wave());
      ctx.globalAlpha = 0.8 + 0.2 * (0.5 + 0.5 * wave());
      ctx.translate(w / 2, h / 2);
      ctx.scale(s, s);
      ctx.translate(-w / 2, -h / 2);
      ctx.drawImage(base, 0, 0, w, h);
      break;
    }

    case 'pixel_scanline': {
      ctx.drawImage(base, 0, 0, w, h);
      const band = Math.max(8, h * 0.12);
      const y = -band + phase * (h + band * 2);
      const g = ctx.createLinearGradient(0, y - band, 0, y + band);
      g.addColorStop(0, 'rgba(0,255,255,0)');
      g.addColorStop(0.5, 'rgba(0,255,255,0.28)');
      g.addColorStop(1, 'rgba(0,255,255,0)');
      ctx.globalCompositeOperation = 'source-atop'; // only over the art, not the background
      ctx.fillStyle = g;
      ctx.fillRect(0, y - band, w, band * 2);
      break;
    }

    case 'electric_flicker': {
      // One soft dip per loop (≤ 1 per second) — no strobing.
      const dip = phase > 0.45 && phase < 0.55 ? Math.sin(((phase - 0.45) / 0.1) * Math.PI) : 0;
      ctx.globalAlpha = 1 - dip * 0.35;
      ctx.drawImage(base, 0, 0, w, h);
      if (dip > 0) {
        ctx.globalAlpha = dip * 0.15;
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = '#00ffff';
        ctx.fillRect(0, 0, w, h);
      }
      break;
    }

    case 'cosmic_drift': {
      const dx = wave() * unit * 0.25;
      const dy = wave(1, 0.25) * unit * 0.2;
      ctx.globalAlpha = 0.9 + 0.1 * wave(2);
      ctx.drawImage(base, dx, dy, w, h);
      ctx.globalAlpha = 1;
      const size = Math.max(1.5, unit * 0.15);
      for (let i = 0; i < 8; i++) {
        const px = ((phase + i / 8) % 1) * w;
        const py = h / 2 + wave(1, i / 8) * (h / 4);
        ctx.fillStyle = `rgba(147,51,234,${(0.35 + 0.25 * wave(1, i / 5)).toFixed(3)})`;
        ctx.fillRect(px, py, size, size);
      }
      break;
    }
  }
  ctx.restore();
}
