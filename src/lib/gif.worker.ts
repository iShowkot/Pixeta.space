/// <reference lib="webworker" />
import { GIFEncoder, applyPalette, quantize } from 'gifenc';

export interface GifJob {
  width: number;
  height: number;
  delay: number;
  frames: ArrayBuffer[];
}

export type GifMessage =
  | { type: 'progress'; value: number }
  | { type: 'done'; bytes: ArrayBuffer }
  | { type: 'error'; message: string };

const post = (msg: GifMessage, transfer: Transferable[] = []) =>
  (self as unknown as DedicatedWorkerGlobalScope).postMessage(msg, transfer);

/** Index a frame with an exact palette when it fits, otherwise a quantised one. Slot 255 = transparent. */
function indexFrame(rgba: Uint8ClampedArray) {
  const TRANSPARENT = 255;
  const index = new Uint8Array(rgba.length / 4);
  const lookup = new Map<number, number>();
  const palette: number[][] = [];
  let exact = true;

  for (let p = 0, i = 0; i < rgba.length; i += 4, p++) {
    if (rgba[i + 3] < 128) {
      index[p] = TRANSPARENT;
      continue;
    }
    const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
    let slot = lookup.get(key);
    if (slot === undefined) {
      if (palette.length >= 255) {
        exact = false;
        break;
      }
      slot = palette.length;
      lookup.set(key, slot);
      palette.push([rgba[i], rgba[i + 1], rgba[i + 2]]);
    }
    index[p] = slot;
  }

  if (!exact) {
    // Too many colours (gradients from effects): quantise the opaque pixels to 255 colours.
    const opaque = new Uint8ClampedArray(rgba);
    for (let i = 3; i < opaque.length; i += 4) opaque[i] = 255;
    const q = quantize(opaque, 255);
    const mapped = applyPalette(opaque, q);
    palette.length = 0;
    palette.push(...q);
    for (let p = 0; p < mapped.length; p++) index[p] = rgba[p * 4 + 3] < 128 ? TRANSPARENT : mapped[p];
  }

  while (palette.length < 256) palette.push([0, 0, 0]);
  return { index, palette, transparentIndex: TRANSPARENT };
}

self.onmessage = (event: MessageEvent<GifJob>) => {
  try {
    const { width, height, delay, frames } = event.data;
    const gif = GIFEncoder();
    frames.forEach((buffer, n) => {
      const { index, palette, transparentIndex } = indexFrame(new Uint8ClampedArray(buffer));
      gif.writeFrame(index, width, height, {
        palette,
        delay,
        transparent: true,
        transparentIndex,
        dispose: 2,
        repeat: 0,
      });
      post({ type: 'progress', value: (n + 1) / frames.length });
    });
    gif.finish();
    const bytes = gif.bytes();
    const copy = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
    post({ type: 'done', bytes: copy }, [copy]);
  } catch (e) {
    post({ type: 'error', message: e instanceof Error ? e.message : 'GIF encoding failed.' });
  }
};
