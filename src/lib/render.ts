import type { PixelShape } from './config';
import type { PixelGrid } from './quantize';
import { traceShape, unitShape } from './shapes';

type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

/** Output size (px) for a grid whose longest side becomes `size`. */
export function outputSize(grid: Pick<PixelGrid, 'width' | 'height'>, size: number) {
  const scale = size / Math.max(grid.width, grid.height);
  return { width: Math.max(1, Math.round(grid.width * scale)), height: Math.max(1, Math.round(grid.height * scale)) };
}

/** Paint the grid into a w×h area. Pixels of the same colour share one path. */
export function drawGrid(ctx: Ctx, grid: PixelGrid, shape: PixelShape, w: number, h: number) {
  const { width, height, data } = grid;
  const cw = w / width;
  const ch = h / height;
  const geometry = unitShape(shape);
  const groups = new Map<number, number[]>(); // rgba packed → cell indices

  for (let i = 0, cell = 0; i < data.length; i += 4, cell++) {
    if (data[i + 3] === 0) continue;
    const key = ((data[i] << 24) | (data[i + 1] << 16) | (data[i + 2] << 8) | data[i + 3]) >>> 0;
    let list = groups.get(key);
    if (!list) groups.set(key, (list = []));
    list.push(cell);
  }

  for (const [key, cells] of groups) {
    const r = key >>> 24;
    const g = (key >>> 16) & 255;
    const b = (key >>> 8) & 255;
    const a = (key & 255) / 255;
    ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
    ctx.beginPath();
    for (const cell of cells) {
      const x = cell % width;
      const y = (cell - x) / width;
      // Squares: snap to whole device pixels so neighbours don't show hairline gaps.
      if (geometry.kind === 'rect') {
        const x0 = Math.round(x * cw);
        const y0 = Math.round(y * ch);
        ctx.rect(x0, y0, Math.round((x + 1) * cw) - x0, Math.round((y + 1) * ch) - y0);
      } else {
        traceShape(ctx, geometry, x * cw, y * ch, cw, ch);
      }
    }
    ctx.fill();
  }
}

export function makeCanvas(width: number, height: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  return c;
}

/** Render a grid to a new canvas at `size` px (longest side), optionally on a solid background. */
export function renderToCanvas(grid: PixelGrid, shape: PixelShape, size: number, background?: string) {
  const { width, height } = outputSize(grid, size);
  const canvas = makeCanvas(width, height);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available in this browser.');
  if (background) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
  }
  drawGrid(ctx, grid, shape, width, height);
  return canvas;
}
