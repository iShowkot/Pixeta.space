import { memo, useEffect, useState, type ReactNode } from 'react';
import { Icon } from '../icons/Icon';
import { ICON } from '../icons/paths';
import { playClick, playHover, setSoundEnabled } from '../lib/sound';
import { useReducedMotion, useSound } from '../state/hooks';
import { useStore, type Page } from '../state/store';

const BASE_HEIGHTS = [6, 8, 10, 14, 16, 10, 8, 8, 6, 10, 10, 16, 10, 6, 16, 10];

const FrequencyBars = memo(function FrequencyBars({ live }: { live: boolean }) {
  const [heights, setHeights] = useState(BASE_HEIGHTS);
  useEffect(() => {
    if (!live) {
      setHeights(BASE_HEIGHTS);
      return;
    }
    const t = setInterval(() => {
      const time = Date.now() / 1000;
      setHeights(
        BASE_HEIGHTS.map((base, i) => {
          const f = 0.8 + i * 0.2;
          const amp = 3 + (i % 4);
          const wave = Math.sin(time * f) * amp + Math.sin(time * f * 1.5 + i) * amp * 0.5 + Math.sin(time * f * 0.7 + i * 2) * amp * 0.3;
          return Math.round(Math.max(4, Math.min(18, base + wave)));
        }),
      );
    }, 100);
    return () => clearInterval(t);
  }, [live]);
  return (
    <div aria-hidden="true" className="flex h-[24px] w-[76px] items-center gap-[2.667px] overflow-hidden px-[6.667px] py-[4px]">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`relative w-[2px] shrink-0 rounded-[132px] transition-all duration-100 ease-out ${live ? 'bg-[#53bf5a]' : 'bg-[#4d4d56]'}`}
          style={{ height: h, top: (16 - h) / 2 }}
        />
      ))}
    </div>
  );
});

function SoundToggle() {
  const on = useSound();
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label="Sound"
      title={on ? 'Turn sound off' : 'Turn sound on'}
      onClick={() => {
        setSoundEnabled(!on);
        if (!on) playClick();
      }}
      onMouseEnter={() => playHover()}
      className={`-m-[4px] flex size-[calc(24px/var(--s,1))] items-center justify-center rounded-[6px] transition-colors duration-150 hover:opacity-80 ${
        on ? 'text-[#53BF5A]' : 'text-[#8a8a8a]'
      }`}
    >
      <Icon name={on ? 'speaker' : 'mute'} size={16} />
    </button>
  );
}

function InfoLink({ children, page, compact }: { children: ReactNode; page: Exclude<Page, null>; compact?: boolean }) {
  const { dispatch } = useStore();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        playClick();
        dispatch({ type: 'page', page });
      }}
      onMouseEnter={() => playHover()}
      className={`group flex ${compact ? 'min-h-[30px]' : 'min-h-[24px]'} items-center justify-center gap-[2px] rounded-[12px] py-[3px] font-orbit text-[13px] leading-[18px] whitespace-pre text-[var(--figma-info)] transition-all duration-150 ease-out hover:text-[#53bf5a] hover:[text-shadow:#4dff4c_0px_2px_14px] focus-visible:text-[#53bf5a]`}
    >
      <span aria-hidden="true" className="hidden group-hover:inline group-focus-visible:inline">
        ..]
      </span>
      <span>{children}</span>
      <span aria-hidden="true" className="hidden group-hover:inline group-focus-visible:inline">
        [..
      </span>
    </button>
  );
}

function Arrow({ path, stroke }: { path: keyof typeof ICON; stroke?: boolean }) {
  return (
    <span className="flex size-[11.984px] items-center justify-center">
      <svg width={12} height={12} viewBox="0 0 12 12" className="rotate-[270deg]" aria-hidden="true">
        {stroke ? <path d={ICON[path]} stroke="#CDD0D5" strokeWidth={0.75} fill="none" /> : <path d={ICON[path]} fill="#CDD0D5" />}
      </svg>
    </span>
  );
}

function Instruction() {
  return (
    <div className="flex flex-col items-start gap-[7px]">
      {/* Decorative glyphs as CSS content so they're never read or contrast-checked as text. */}
      <span aria-hidden="true" data-glyph="] . . " className="font-orbit text-[14px] leading-[18px] tracking-[2px] whitespace-pre text-[#4d4d56] before:content-[attr(data-glyph)]" />
      <p className="font-orbit text-[14px] leading-[18px] tracking-[2px] whitespace-pre text-[var(--figma-info)]">
        {'pixelate any image or svg '}
        <span aria-hidden="true" data-glyph="[ . ." className="before:content-[attr(data-glyph)]" />
      </p>
      <div aria-hidden="true" className="flex rotate-180 -scale-y-100 items-center gap-[7px] pt-[7px] opacity-40">
        <Arrow path="arrowA" stroke />
        <Arrow path="arrowB" stroke />
        <Arrow path="arrowC" />
        <Arrow path="arrowD" />
        <Arrow path="arrowE" />
        <Arrow path="arrowF" stroke />
        <span className="size-[11.984px]" />
        <Arrow path="arrowG" stroke />
      </div>
    </div>
  );
}

function Coordinates({ compact = false }: { compact?: boolean }) {
  const reduced = useReducedMotion();
  const [rpy, setRpy] = useState({ r: 306, p: 87, y: -12 });
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => {
      setRpy((v) => ({
        r: Math.max(-180, Math.min(360, Math.round((v.r + (Math.random() - 0.5) * 2) * 10) / 10)),
        p: Math.max(-90, Math.min(90, Math.round((v.p + (Math.random() - 0.5) * 1.5) * 10) / 10)),
        y: Math.max(-180, Math.min(180, Math.round((v.y + (Math.random() - 0.5) * 1.2) * 10) / 10)),
      }));
    }, 150);
    return () => clearInterval(t);
  }, [reduced]);
  const fmt = (n: number) => `${n >= 0 ? '+' : '-'}${String(Math.abs(n)).padStart(3, '0')}`;
  const row = (label: string, value: number) => (
    <p className="leading-[18px] whitespace-pre text-[var(--figma-info)]">
      {`${label}:${compact ? '  ' : '     '}`}
      <span className="inline-block w-[32px] text-right text-[var(--figma-text-icons-light)]">{fmt(value)}</span>
    </p>
  );
  return (
    <div aria-hidden="true" className="flex flex-col items-end gap-[8px] text-right font-orbit text-[14px] tracking-[2px]">
      {row('R', rpy.r)}
      {row('P', rpy.p)}
      {row('Y', rpy.y)}
    </div>
  );
}

/** Top bar: sound + headline + links. */
export function InfoTop({ compact = false }: { compact?: boolean }) {
  const on = useSound();
  const reduced = useReducedMotion();
  return (
    <div className={`flex w-full flex-col items-center ${compact ? 'gap-[16px]' : 'gap-[41px]'}`}>
      <div className="flex w-full items-start justify-between">
        <FrequencyBars live={on && !reduced} />
        <SoundToggle />
      </div>
      <div className={`flex w-full items-start justify-between ${compact ? 'px-[8px]' : 'pl-[172px] pr-[280px]'}`}>
        <Instruction />
        <nav aria-label="Help" className="flex w-[155px] flex-col items-center justify-center gap-[4px] self-stretch">
          <InfoLink page="about" compact={compact}>
            about
          </InfoLink>
          <InfoLink page="howto" compact={compact}>
            how to use pixeta
          </InfoLink>
        </nav>
      </div>
    </div>
  );
}

export function MissionInfo({ compact = false }: { compact?: boolean }) {
  const { state } = useStore();
  return (
    <div className="flex w-full items-start justify-between">
      <div className="flex flex-col items-start gap-[8px] font-orbit text-[14px] leading-[18px] tracking-[2px] whitespace-pre text-[var(--figma-info)]">
        <p aria-hidden="true">mission pixeta</p>
        <p>
          {'attempts: '}
          <span className="text-[var(--figma-text-icons-light)]">{state.attempts}</span>
          <span className="sr-only"> exports so far</span>
        </p>
      </div>
      <Coordinates compact={compact} />
    </div>
  );
}

export function Direction() {
  const arrow = (rotate: string) => (
    <span className="flex h-[16px] w-[12px] items-center justify-center">
      <svg width={16} height={12} viewBox="0 0 16 12" className={`${rotate} -scale-y-100 shrink-0`}>
        <path d={ICON.direction} stroke="#5B5B5B" fill="none" />
      </svg>
    </span>
  );
  return (
    <div aria-hidden="true" className="flex w-full items-center justify-between">
      {arrow('rotate-[270deg]')}
      {arrow('rotate-90')}
    </div>
  );
}

/** Desktop overlay positioned over the 1280×720 stage, as in the Figma file. */
export function InfoLayer() {
  return (
    <div className="absolute left-[81px] top-[57px] flex w-[1118.35px] flex-col items-start gap-[249px]">
      <header className="w-full">
        <InfoTop />
      </header>
      <Direction />
      <footer className="w-full">
        <MissionInfo />
      </footer>
    </div>
  );
}
