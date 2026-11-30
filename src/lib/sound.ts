/**
 * UI sounds. Custom clips load from Dropbox in the background; until they
 * arrive (or if they fail) short synthesised tones are used instead.
 * Nothing plays before the first user gesture, and nothing plays while muted.
 */
const SOURCES = {
  hover: 'https://www.dropbox.com/scl/fi/656e3g6wpvc6b94wd2fjq/hover.wav?rlkey=3jl7bw9ov3sqzrrv4x7essczk&st=ad0n5m4e&dl=1',
  click: 'https://www.dropbox.com/scl/fi/86kfadkqu3uytuveo5z9r/click.wav?rlkey=c1rfoit5ptr0h2z6qhxl63fr9&st=i4w7vruj&dl=1',
  music: 'https://www.dropbox.com/scl/fi/7j27h76pxaopvp5vg18qz/background-space.mp3?rlkey=26tozw1zgimywtzz37ap1y74l&st=7ym1cws3&dl=1',
};

const STORAGE_KEY = 'pixeta:sound';

function readPreference(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

let enabled = readPreference();
let unlocked = false;
let ctx: AudioContext | null = null;
const clips: Partial<Record<'hover' | 'click', HTMLAudioElement>> = {};
let music: HTMLAudioElement | null = null;
let lastHover = 0;
const listeners = new Set<(on: boolean) => void>();

function loadClip(kind: 'hover' | 'click', volume: number) {
  const audio = new Audio();
  audio.preload = 'auto';
  audio.volume = volume;
  audio.addEventListener('canplaythrough', () => (clips[kind] = audio), { once: true });
  audio.src = SOURCES[kind];
}

function tone(freq: number, duration: number, volume: number) {
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t = ctx.currentTime;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + duration);
}

function playClip(kind: 'hover' | 'click') {
  const clip = clips[kind];
  if (clip) {
    const c = clip.cloneNode(true) as HTMLAudioElement;
    c.volume = clip.volume;
    void c.play().catch(() => undefined);
  } else if (kind === 'hover') tone(800, 0.15, 0.25);
  else tone(1200, 0.1, 0.35);
}

function startMusic() {
  if (!enabled || !unlocked) return;
  if (!music) {
    music = new Audio(SOURCES.music);
    music.loop = true;
    music.volume = 0.45;
  }
  void music.play().catch(() => undefined);
}

function stopMusic() {
  music?.pause();
}

/** Call once on the first pointer/keyboard interaction (browser autoplay rules). */
export function unlockAudio() {
  if (unlocked) return;
  unlocked = true;
  loadClip('hover', 0.6);
  loadClip('click', 0.7);
  startMusic();
}

export function playHover() {
  if (!enabled || !unlocked) return;
  const now = performance.now();
  if (now - lastHover < 60) return; // sweeping across controls shouldn't machine-gun
  lastHover = now;
  playClip('hover');
}

export function playClick() {
  if (!enabled || !unlocked) return;
  playClip('click');
}

export function isSoundEnabled() {
  return enabled;
}

export function setSoundEnabled(on: boolean) {
  enabled = on;
  try {
    localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
  } catch {
    // private mode — preference just won't persist
  }
  if (on) startMusic();
  else stopMusic();
  listeners.forEach((fn) => fn(on));
}

export function onSoundChange(fn: (on: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
