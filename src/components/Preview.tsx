import { useEffect, useMemo, useRef, useState } from 'react';
import { paintFrame } from '../lib/animate';
import type { PixelConfig } from '../lib/config';
import type { PixelGrid } from '../lib/quantize';
import { outputSize, renderToCanvas } from '../lib/render';
import type { LoadedSource } from '../lib/source';
import { useReducedMotion } from '../state/hooks';

const BOX = 180;

function describe(grid: PixelGrid, config: PixelConfig) {
  const colours = config.palette.slice(0, config.colorCount).filter(Boolean).length;
  const anim = config.animation === 'static' ? '' : `, ${config.animation.replace(/_/g, ' ')} animation`;
  return `Pixel art preview: ${grid.width} by ${grid.height} grid, ${config.shape} pixels, ${colours || 'original'} colour${colours === 1 ? '' : 's'}${anim}`;
}

export function PixelPreview({ grid, config }: { grid: PixelGrid; config: PixelConfig }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const animated = config.animation !== 'static';
  const playing = animated && !reduced && !paused;
  const { width, height } = outputSize(grid, BOX);

  // Render the art once per change at device resolution; animation just re-composites it.
  const base = useMemo(() => {
    const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    return { canvas: renderToCanvas(grid, config.shape, Math.round(BOX * dpr)), dpr };
  }, [grid, config.shape]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { canvas: art, dpr } = base;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const w = canvas.width;
    const h = canvas.height;
    const unit = w / grid.width;
    let frame = 0;
    const start = performance.now();
    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      paintFrame(ctx, art, playing ? config.animation : 'static', (now - start) / 1000, w, h, unit);
      if (playing) frame = requestAnimationFrame(draw);
    };
    draw(start);
    if (playing) frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [base, width, height, grid.width, config.animation, playing]);

  return (
    <div className="relative flex size-full items-center justify-center">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={describe(grid, config)}
        style={{ width, height, imageRendering: config.shape === 'square' ? 'pixelated' : 'auto' }}
      />
      {animated && !reduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Play preview animation' : 'Pause preview animation'}
          className="absolute bottom-[6px] right-[6px] flex size-[24px] items-center justify-center rounded-[6px] bg-[#192123]/80 text-[var(--figma-text-icons-light)] hover:text-[var(--figma-glow)]"
        >
          {paused ? (
            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
              <path d="M0 0 10 6 0 12Z" fill="currentColor" />
            </svg>
          ) : (
            <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true">
              <path d="M0 0h3v12H0zM7 0h3v12H7z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </div>
  );
}

export function OriginalPreview({ source }: { source: LoadedSource }) {
  return (
    <img
      src={source.url}
      alt={`Original: ${source.name}`}
      draggable={false}
      className="max-h-[180px] max-w-[180px] object-contain"
      style={{ width: '100%', height: '100%' }}
    />
  );
}
