import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from '../icons/Icon';
import { playClick, playHover } from '../lib/sound';
import { useReducedMotion } from '../state/hooks';
import { useStore } from '../state/store';

const ABOUT = `Pixeta is a fun project, I enjoyed making this. I believe you will enjoy using it!
I will really appreciate if you say hello! So..😀`;

const HOWTO = `Welcome to Pixeta! 🚀 Your cosmic pixel art generator.

1. Upload
   - Click Upload or the canvas, or drop a file onto it
   - SVG, PNG, JPEG, WebP and GIF (first frame) all work

2. Earth tab 🌍
   - Surprise me! rolls a random look
   - Presets: Gameboy, Monotone, Electric, Alien
   - Grid Size: 8 to 160 cells. Icons shine at 14 to 24
   - Palette: click a colour to change it. Focus or hover it and press Delete (or the red x) to clear it

3. Space tab 🚀
   - Background: Transparent, Fill, Remove Transparency or Checkerboard
   - Path Quality: High Fidelity, Balanced or Minimal (SVG precision)
   - Colors: use 1 to 4 palette colours
   - Animation: Static, Glitter, Pulse, Scanline, Flicker or Drift
   - Shape: square, circle, diamond, star, triangle or hexagon

4. Export
   - SVG downloads in one click
   - The ⋮ menu: choose a size, then PNG, JPEG, GIF or Copy SVG
   - JPEG has no transparency, so it gets a solid background
   - Animated looks export as looping GIFs and animated SVGs

Keyboard: Tab moves between controls. Arrow keys work in tabs, sliders, shapes and menus. Escape closes.

Happy pixelating! 🎨✨`;

function delayFor(text: string, i: number, base: number) {
  const ch = text[i];
  let d = base + (Math.random() * base * 0.5 - base * 0.25);
  if ('.!?'.includes(ch)) d += base * 5;
  else if (ch === ',') d += base * 2.5;
  else if (ch === '\n') d += base * 7;
  return d;
}

/** Typewriter reveal. Screen readers get the full text immediately; reduced motion skips the effect. */
function useTypewriter(text: string, base: number, startDelay: number) {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? text.length : 0);
  const [started, setStarted] = useState(reduced);
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [reduced, startDelay]);
  useEffect(() => {
    if (!started || n >= text.length) return;
    const t = setTimeout(() => setN((i) => i + 1), delayFor(text, n, base));
    return () => clearTimeout(t);
  }, [started, n, text, base]);
  return { shown: text.slice(0, n), done: n >= text.length, skip: () => setN(text.length) };
}

interface DialogProps {
  title: string;
  text: string;
  speed: number;
  startDelay: number;
  width: number;
  height: number;
  action: (close: () => void) => ReactNode;
  onClose: () => void;
}

function Dialog({ title, text, speed, startDelay, width, height, action, onClose }: DialogProps) {
  const id = useId();
  const [leaving, setLeaving] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<Element | null>(document.activeElement);
  const reduced = useReducedMotion();
  const { shown, done, skip } = useTypewriter(text, speed, startDelay);

  const close = () => {
    if (leaving) return;
    playClick();
    setLeaving(true);
    setTimeout(
      () => {
        onClose();
        (returnTo.current as HTMLElement | null)?.focus?.();
      },
      reduced ? 0 : 450,
    );
  };

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    if (!done && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [shown, done]);

  // Keep Tab inside the dialog; Escape closes.
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== 'Tab' || !panelRef.current) return;
    const items = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center" onKeyDown={onKeyDown}>
      <div
        aria-hidden="true"
        onClick={close}
        className={`absolute inset-0 bg-black/50 backdrop-blur-[7px] ${leaving ? 'warp-backdrop-exit' : 'warp-backdrop-enter'}`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        className={`relative flex w-full flex-col items-center gap-[26px] px-[20px] ${leaving ? 'warp-content-exit' : 'warp-content-enter'}`}
        style={{ maxWidth: width + 40 }}
      >
        <h2 id={`${id}-title`} className="sr-only">
          {title}
        </h2>
        <div
          ref={scrollRef}
          onClick={() => !done && skip()}
          className="relative w-full overflow-y-auto border border-transparent [background:linear-gradient(#192123,#192123)_padding-box,linear-gradient(#4DFF4C,#213E20)_border-box]"
          style={{ height: `min(${height}px, calc(100vh - 140px))` }}
        >
          <div className="flex min-h-full flex-col items-center gap-[40px] bg-black/30 p-[32px]">
            <p id={`${id}-text`} className="sr-only">
              {text}
            </p>
            <div aria-hidden="true" className="w-full font-orbit text-[14px] leading-[18px] whitespace-pre-wrap text-white">
              {shown}
              {!done && <span className="ml-[1px] inline-block h-[14px] w-[2px] bg-[#4DFF4C] align-text-bottom motion-safe:animate-[blink_0.53s_steps(1)_infinite]" />}
            </div>
            {done && <div className="-mt-[12px] animate-fadeIn">{action(close)}</div>}
          </div>
        </div>
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={close}
          onMouseEnter={() => playHover()}
          className="flex size-[32px] items-center justify-center rounded-full text-[#53BF5A] transition-all duration-150 hover:scale-110 hover:text-[#4dff4c]"
        >
          <Icon name="cross" size={24} />
        </button>
      </div>
    </div>
  );
}

const CTA =
  'flex items-center gap-[2px] rounded-[12px] py-[3px] font-orbit text-[13px] leading-[18px] whitespace-pre text-[#53bf5a] transition-transform duration-150 hover:scale-105 [text-shadow:#4dff4c_0px_2px_14px]';

export function InfoDialogs() {
  const { state, dispatch } = useStore();
  const close = () => dispatch({ type: 'page', page: null });

  if (state.page === 'about') {
    return (
      <Dialog
        title="About Pixeta"
        text={ABOUT}
        speed={70}
        startDelay={800}
        width={337}
        height={262}
        onClose={close}
        action={() => (
          <a href="https://www.linkedin.com/in/shawonn/" target="_blank" rel="noopener noreferrer" onClick={() => playClick()} className={CTA}>
            <span aria-hidden="true">..]</span>
            <span>💌 Say Hello!</span>
            <span aria-hidden="true">[..</span>
            <span className="sr-only"> (LinkedIn, opens in a new tab)</span>
          </a>
        )}
      />
    );
  }
  if (state.page === 'howto') {
    return (
      <Dialog
        title="How to use Pixeta"
        text={HOWTO}
        speed={18}
        startDelay={400}
        width={560}
        height={550}
        onClose={close}
        action={(dismiss) => (
          <button type="button" onClick={dismiss} className={CTA}>
            <span aria-hidden="true">..]</span>
            <span>🚀 Got It!</span>
            <span aria-hidden="true">[..</span>
          </button>
        )}
      />
    );
  }
  return null;
}
