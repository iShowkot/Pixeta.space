import { useEffect, useState, useSyncExternalStore } from 'react';
import { isSoundEnabled, onSoundChange, unlockAudio } from '../lib/sound';

function mediaStore(query: string) {
  return {
    subscribe(cb: () => void) {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', cb);
      return () => mql.removeEventListener('change', cb);
    },
    get: () => window.matchMedia(query).matches,
  };
}

const reducedMotion = mediaStore('(prefers-reduced-motion: reduce)');
export function useReducedMotion() {
  return useSyncExternalStore(reducedMotion.subscribe, reducedMotion.get, () => false);
}

export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 720;
/** Visible content runs from y≈57 (sound bar) to y≈775 (mission info), a bit past the 720 frame. */
export const CONTENT_HEIGHT = 740;
/** Width of the stacked phone layout before scaling. */
export const COMPACT_WIDTH = 460;

export interface Viewport {
  compact: boolean;
  /** Scale applied to the fixed-size design. */
  scale: number;
}

function measure(): Viewport {
  const w = window.innerWidth;
  const h = window.innerHeight;
  // The 1280×720 console stays readable down to ~70%. Below that, stack the panels instead of rotating.
  const fit = Math.min((w - 24) / STAGE_WIDTH, (h - 12) / CONTENT_HEIGHT);
  if (fit >= 0.7 || (w >= 1000 && h >= 520)) return { compact: false, scale: Math.min(1, Math.max(fit, 0.5)) };
  return { compact: true, scale: Math.min(1.25, Math.max(0.6, (w - 16) / COMPACT_WIDTH)) };
}

export function useViewport(): Viewport {
  const [vp, setVp] = useState<Viewport>(measure);
  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setVp(measure()));
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle('compact', vp.compact);
  }, [vp.compact]);
  return vp;
}

/** Sound preference, shared across components. */
export function useSound() {
  return useSyncExternalStore(onSoundChange as (cb: () => void) => () => void, isSoundEnabled, () => true);
}

/** Unlock audio on the first real user gesture (autoplay policy). */
export function useAudioUnlock() {
  useEffect(() => {
    const events = ['pointerdown', 'keydown', 'touchstart'] as const;
    const unlock = () => {
      unlockAudio();
      events.forEach((e) => document.removeEventListener(e, unlock, true));
    };
    events.forEach((e) => document.addEventListener(e, unlock, { capture: true, once: false }));
    return () => events.forEach((e) => document.removeEventListener(e, unlock, true));
  }, []);
}
