import type { PixelShape } from './config';

export type ShapeGeometry =
  | { kind: 'rect' }
  | { kind: 'circle'; cx: number; cy: number; r: number }
  | { kind: 'poly'; points: [number, number][] };

const cache = new Map<PixelShape, ShapeGeometry>();

/** Shape of one pixel inside a 1×1 cell (origin top-left). */
export function unitShape(shape: PixelShape): ShapeGeometry {
  const hit = cache.get(shape);
  if (hit) return hit;
  let g: ShapeGeometry;
  switch (shape) {
    case 'square':
      g = { kind: 'rect' };
      break;
    case 'circle':
      g = { kind: 'circle', cx: 0.5, cy: 0.5, r: 0.5 };
      break;
    case 'diamond':
      g = { kind: 'poly', points: [[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]] };
      break;
    case 'triangle':
      g = { kind: 'poly', points: [[0.5, 0], [1, 1], [0, 1]] };
      break;
    case 'hexagon':
      g = {
        kind: 'poly',
        points: Array.from({ length: 6 }, (_, i) => {
          const a = (Math.PI / 3) * i;
          return [0.5 + 0.5 * Math.cos(a), 0.5 + 0.5 * Math.sin(a)] as [number, number];
        }),
      };
      break;
    case 'star':
      g = {
        kind: 'poly',
        points: Array.from({ length: 10 }, (_, i) => {
          const a = (Math.PI / 5) * i - Math.PI / 2;
          const r = i % 2 === 0 ? 0.5 : 0.2;
          return [0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)] as [number, number];
        }),
      };
      break;
    default: {
      const never: never = shape;
      throw new Error(`Unknown shape: ${String(never)}`);
    }
  }
  cache.set(shape, g);
  return g;
}

/** Trace one pixel's shape onto a canvas path (cell at x,y with size cw×ch). */
export function traceShape(
  ctx: CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D,
  geometry: ShapeGeometry,
  x: number,
  y: number,
  cw: number,
  ch: number,
) {
  if (geometry.kind === 'rect') {
    ctx.rect(x, y, cw, ch);
    return;
  }
  if (geometry.kind === 'circle') {
    const r = Math.min(cw, ch) * geometry.r;
    ctx.moveTo(x + geometry.cx * cw + r, y + geometry.cy * ch);
    ctx.arc(x + geometry.cx * cw, y + geometry.cy * ch, r, 0, Math.PI * 2);
    return;
  }
  const [first, ...rest] = geometry.points;
  ctx.moveTo(x + first[0] * cw, y + first[1] * ch);
  for (const [px, py] of rest) ctx.lineTo(x + px * cw, y + py * ch);
  ctx.closePath();
}
