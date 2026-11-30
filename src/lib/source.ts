import { gridDimensions, type PixelGrid } from './quantize';

export interface LoadedSource {
  kind: 'svg' | 'image';
  name: string;
  /** Object URL for showing the original (revoke with `releaseSource`). */
  url: string;
  image: HTMLImageElement;
  /** Natural size of the artwork, used for "Original size" export. */
  width: number;
  height: number;
}

export class SourceError extends Error {}

export const MAX_SVG_BYTES = 5 * 1024 * 1024;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const ACCEPT = '.svg,image/svg+xml,.png,image/png,.jpg,.jpeg,image/jpeg,.webp,image/webp,.gif,image/gif';
const RASTER_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
const RASTER_EXT = /\.(png|jpe?g|webp|gif)$/i;

const BLOCKED_ELEMENTS = ['script', 'foreignObject', 'iframe', 'embed', 'object', 'audio', 'video', 'handler', 'listener'];
/** Rasterise SVGs at least this large so big grids stay sharp. */
const SVG_RENDER_SIZE = 1024;

function parseLength(value: string | null): number | null {
  if (!value || value.trim().endsWith('%')) return null;
  const n = parseFloat(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/** Remove anything executable or external and give the SVG a definite size. */
export function sanitizeSvg(text: string): { markup: string; width: number; height: number } {
  const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
  const root = doc.documentElement;
  if (doc.getElementsByTagName('parsererror').length > 0 || root.localName !== 'svg') {
    throw new SourceError("That SVG couldn't be read. Check that it's a valid SVG file.");
  }

  for (const tag of BLOCKED_ELEMENTS) {
    for (const el of Array.from(root.getElementsByTagName(tag))) el.remove();
  }
  for (const el of [root, ...Array.from(root.getElementsByTagName('*'))]) {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name.toLowerCase();
      const value = attr.value.trim().toLowerCase();
      if (name.startsWith('on')) el.removeAttribute(attr.name);
      else if ((name === 'href' || name === 'xlink:href') && !value.startsWith('#') && !value.startsWith('data:image/')) {
        el.removeAttribute(attr.name);
      }
    }
  }

  const vb = (root.getAttribute('viewBox') ?? '').split(/[\s,]+/).map(Number);
  const hasViewBox = vb.length === 4 && vb.every(Number.isFinite) && vb[2] > 0 && vb[3] > 0;
  let width = parseLength(root.getAttribute('width')) ?? (hasViewBox ? vb[2] : null);
  let height = parseLength(root.getAttribute('height')) ?? (hasViewBox ? vb[3] : null);
  if (width && !height) height = hasViewBox ? (width * vb[3]) / vb[2] : width;
  if (height && !width) width = hasViewBox ? (height * vb[2]) / vb[3] : height;
  width ??= 512;
  height ??= 512;
  if (!hasViewBox) root.setAttribute('viewBox', `0 0 ${width} ${height}`);

  // Render large so the grid sampler has detail to work with.
  const scale = Math.max(1, SVG_RENDER_SIZE / Math.max(width, height));
  root.setAttribute('width', String(Math.round(width * scale)));
  root.setAttribute('height', String(Math.round(height * scale)));
  root.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  return { markup: new XMLSerializer().serializeToString(root), width, height };
}

function decode(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new SourceError("That file couldn't be opened as an image."));
    img.src = url;
  });
}

export function isSvgFile(file: File) {
  return file.type === 'image/svg+xml' || /\.svg$/i.test(file.name);
}

export async function loadSource(file: File): Promise<LoadedSource> {
  const svg = isSvgFile(file);
  const raster = !svg && (RASTER_TYPES.includes(file.type) || RASTER_EXT.test(file.name));
  if (!svg && !raster) throw new SourceError('Please choose an SVG, PNG, JPEG, WebP or GIF file.');

  const limit = svg ? MAX_SVG_BYTES : MAX_IMAGE_BYTES;
  if (file.size > limit) {
    const mb = (file.size / 1024 / 1024).toFixed(1);
    throw new SourceError(`That file is ${mb} MB. The limit is ${limit / 1024 / 1024} MB for ${svg ? 'SVG' : 'images'}.`);
  }
  if (file.size === 0) throw new SourceError('That file is empty.');

  if (svg) {
    const { markup, width, height } = sanitizeSvg(await file.text());
    const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
    try {
      const image = await decode(url);
      return { kind: 'svg', name: file.name, url, image, width, height };
    } catch (e) {
      URL.revokeObjectURL(url);
      throw e;
    }
  }

  const url = URL.createObjectURL(file);
  try {
    const image = await decode(url);
    if (!image.naturalWidth || !image.naturalHeight) throw new SourceError('That image has no size.');
    return { kind: 'image', name: file.name, url, image, width: image.naturalWidth, height: image.naturalHeight };
  } catch (e) {
    URL.revokeObjectURL(url);
    throw e;
  }
}

export function releaseSource(source: LoadedSource | null) {
  if (source) URL.revokeObjectURL(source.url);
}

/** Downsample the source onto the pixel grid. */
export function sampleGrid(source: LoadedSource, gridSize: number): PixelGrid {
  const { width, height } = gridDimensions(source.width, source.height, gridSize);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new SourceError('Canvas is not available in this browser.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Photos: halve step by step so big reductions average colours instead of aliasing.
  // SVGs are vector and rasterise cleanly at the target size in one go.
  let src: CanvasImageSource = source.image;
  let sw = source.width;
  let sh = source.height;
  if (source.kind === 'image') {
    while (sw / 2 >= width * 2 && sh / 2 >= height * 2) {
      const step = document.createElement('canvas');
      step.width = Math.round(sw / 2);
      step.height = Math.round(sh / 2);
      const sctx = step.getContext('2d');
      if (!sctx) break;
      sctx.imageSmoothingQuality = 'high';
      sctx.drawImage(src, 0, 0, step.width, step.height);
      src = step;
      sw = step.width;
      sh = step.height;
    }
  }

  ctx.drawImage(src, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);
  return { width, height, data };
}
