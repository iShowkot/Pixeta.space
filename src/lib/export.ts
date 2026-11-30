import { ANIMATION_PERIOD, paintFrame } from './animate';
import type { PixelConfig } from './config';
import type { PixelGrid } from './quantize';
import { makeCanvas, outputSize, renderToCanvas } from './render';
import { gridToSvg } from './svg';
import type { GifJob, GifMessage } from './gif.worker';

export const EXPORT_SIZES = ['original', 16, 32, 64, 128, 256, 512, 1024] as const;
export type ExportSize = (typeof EXPORT_SIZES)[number];
export const DEFAULT_EXPORT_SIZE: ExportSize = 512;

export function exportSizeLabel(size: ExportSize) {
  return size === 'original' ? 'Original Size' : `${size}×${size}`;
}

/** Longest side in px. "Original" follows the uploaded artwork, kept within 16–4096. */
export function resolveSize(size: ExportSize, sourceWidth: number, sourceHeight: number): number {
  if (size !== 'original') return size;
  const longest = Math.round(Math.max(sourceWidth, sourceHeight)) || 512;
  return Math.max(16, Math.min(4096, longest));
}

export function baseName(fileName: string | undefined) {
  const stem = (fileName ?? '').replace(/\.[^.]+$/, '').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '');
  return `${stem || 'pixeta'}-pixel`;
}

/** Save a blob as a download. The anchor is attached and the URL released later (Firefox/Safari need both). */
export function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function svgBlob(grid: PixelGrid, config: PixelConfig, size: number) {
  return new Blob([gridToSvg(grid, config, { size })], { type: 'image/svg+xml' });
}

function canvasBlob(canvas: HTMLCanvasElement, type: string, quality?: number): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('The browser could not create the image.'))), type, quality),
  );
}

export function pngBlob(grid: PixelGrid, config: PixelConfig, size: number) {
  return canvasBlob(renderToCanvas(grid, config.shape, size), 'image/png');
}

/** JPEG has no transparency: flatten onto the chosen background, or white. */
export function jpegBlob(grid: PixelGrid, config: PixelConfig, size: number) {
  const bg = config.background === 'fill' && config.backgroundColor ? config.backgroundColor : '#FFFFFF';
  return canvasBlob(renderToCanvas(grid, config.shape, size, bg), 'image/jpeg', 0.92);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied or insecure context — fall through to the legacy path.
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

export interface GifTask {
  promise: Promise<Blob>;
  cancel: () => void;
}

const GIF_FPS = 12;

/**
 * Encode a GIF in a worker. Animated configs loop exactly once per animation period.
 * `onProgress` gets 0..1.
 */
export function gifTask(grid: PixelGrid, config: PixelConfig, size: number, onProgress: (p: number) => void): GifTask {
  const { width, height } = outputSize(grid, size);
  const base = renderToCanvas(grid, config.shape, size);
  const animated = config.animation !== 'static';
  const period = ANIMATION_PERIOD[config.animation];
  const count = animated ? Math.round(period * GIF_FPS) : 1;
  const delay = animated ? Math.round(1000 / GIF_FPS) : 1000;
  const unit = width / grid.width;

  const frame = makeCanvas(width, height);
  const ctx = frame.getContext('2d', { willReadFrequently: true })!;
  const frames: ArrayBuffer[] = [];
  for (let i = 0; i < count; i++) {
    ctx.clearRect(0, 0, width, height);
    paintFrame(ctx, base, config.animation, (i / count) * period, width, height, unit);
    frames.push(ctx.getImageData(0, 0, width, height).data.buffer as ArrayBuffer);
    onProgress(((i + 1) / count) * 0.3);
  }

  const worker = new Worker(new URL('./gif.worker.ts', import.meta.url), { type: 'module' });
  let settled = false;
  let rejectFn: (e: Error) => void = () => {};

  const promise = new Promise<Blob>((resolve, reject) => {
    rejectFn = reject;
    worker.onmessage = (e: MessageEvent<GifMessage>) => {
      const msg = e.data;
      if (msg.type === 'progress') onProgress(0.3 + msg.value * 0.7);
      else if (msg.type === 'done') {
        settled = true;
        worker.terminate();
        resolve(new Blob([msg.bytes], { type: 'image/gif' }));
      } else {
        settled = true;
        worker.terminate();
        reject(new Error(msg.message));
      }
    };
    worker.onerror = () => {
      settled = true;
      worker.terminate();
      reject(new Error('The GIF encoder stopped unexpectedly.'));
    };
    const job: GifJob = { width, height, delay, frames };
    worker.postMessage(job, frames);
  });

  return {
    promise,
    cancel: () => {
      if (settled) return;
      settled = true;
      worker.terminate();
      rejectFn(new DOMException('Cancelled', 'AbortError'));
    },
  };
}
