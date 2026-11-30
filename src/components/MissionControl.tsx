import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Icon, type IconName } from '../icons/Icon';
import {
  ANIMATIONS,
  BACKGROUNDS,
  MAX_COLORS,
  QUALITIES,
  matchPreset,
  surpriseConfig,
  type Animation,
  type BackgroundMode,
  type PathQuality,
  type PixelShape,
  type PresetId,
} from '../lib/config';
import { playClick, playHover } from '../lib/sound';
import { useStore, type Tab } from '../state/store';
import { ColorStack } from './ColorStack';
import { GridSlider } from './GridSlider';
import { Listbox } from './Listbox';

/* ── Tabs ─────────────────────────────────────────────────────────── */

const TABS: { id: Tab; label: string; accessible: string; shape: string }[] = [
  { id: 'earth', label: '..]EARTH[..', accessible: 'Earth: presets and palette', shape: 'rounded-l-[99px] rounded-r-[4px]' },
  { id: 'space', label: '..]SPACE[..', accessible: 'Space: background, quality, colours, animation and shape', shape: 'rounded-l-[4px] rounded-r-[99px]' },
];

function Tabs({ ids }: { ids: Record<Tab, { tab: string; panel: string }> }) {
  const { state, dispatch } = useStore();
  const refs = useRef<Record<Tab, HTMLButtonElement | null>>({ earth: null, space: null });

  const select = (tab: Tab, focus = false) => {
    if (tab !== state.tab) playClick();
    dispatch({ type: 'tab', tab });
    if (focus) refs.current[tab]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const next: Tab = e.key === 'Home' ? 'earth' : e.key === 'End' ? 'space' : state.tab === 'earth' ? 'space' : 'earth';
      select(next, true);
    }
  };

  return (
    <div role="tablist" aria-label="Mission control" className="flex w-[220px] gap-[4px]" onKeyDown={onKey}>
      {TABS.map((t) => {
        const selected = state.tab === t.id;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el;
            }}
            id={ids[t.id].tab}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={ids[t.id].panel}
            aria-label={t.accessible}
            tabIndex={selected ? 0 : -1}
            onClick={() => select(t.id)}
            onMouseEnter={() => playHover()}
            className={`h-[32px] min-w-px grow basis-0 px-[24px] font-orbit text-[12px] leading-[18px] whitespace-pre transition-all duration-150 ease-out ${t.shape} ${
              selected
                ? 'bg-[var(--figma-accent)] text-[var(--figma-text-icons-dark)] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)]'
                : 'bg-[var(--figma-actions-bg)] text-[var(--figma-text-icons-light)] hover:bg-[var(--figma-actions-hover)] hover:text-[var(--figma-glow)]'
            }`}
          >
            <span aria-hidden="true">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ── Earth ────────────────────────────────────────────────────────── */

const PRESET_BUTTONS: { id: PresetId; label: string; icon: IconName }[] = [
  { id: 'gameboy', label: 'Gameboy', icon: 'gameboy' },
  { id: 'monotone', label: 'Monotone', icon: 'monotone' },
  { id: 'electric', label: 'Electric', icon: 'electric' },
  { id: 'alien', label: 'Alien', icon: 'alien' },
];

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative w-full rounded-[12px] bg-[var(--figma-surface)] ${className}`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[12px] border border-[var(--figma-accent)] shadow-[14px_34px_38.2px_0px_rgba(0,0,0,0.25)]" />
      <div className="relative flex w-full items-start justify-center gap-[4px] p-[12px]">{children}</div>
    </div>
  );
}

function EarthPanel() {
  const { state, dispatch } = useStore();
  const { config } = state;
  const active = matchPreset(config);

  return (
    <Panel>
      <div className="flex w-[278px] flex-wrap content-start items-start gap-[4px] self-stretch">
        <button
          type="button"
          onClick={() => {
            playClick();
            dispatch({ type: 'replace', config: surpriseConfig() });
          }}
          onMouseEnter={() => playHover()}
          className="group flex h-[32px] min-w-px grow basis-0 items-center justify-center gap-[8px] rounded-[6px] bg-[var(--figma-actions-bg)] px-[24px] font-orbit text-[12px] leading-[18px] text-[var(--figma-magic-text)] transition-colors duration-150 ease-out hover:bg-[var(--figma-actions-hover)] hover:text-[var(--figma-magic-text-hover)]"
        >
          <span className="relative size-[16px] overflow-hidden text-[var(--figma-magic)]">
            <Icon name="moon" size={20} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
          </span>
          Surprise me!
        </button>

        <div role="group" aria-label="Presets" className="flex w-[278px] flex-wrap gap-[4px]">
          {PRESET_BUTTONS.map((p) => {
            const on = active === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  playClick();
                  dispatch({ type: 'preset', id: p.id });
                }}
                onMouseEnter={() => playHover()}
                className={`flex w-[137px] items-center justify-center gap-[8px] rounded-[6px] px-[24px] py-[7px] font-orbit text-[12px] leading-[18px] transition-all duration-150 ease-out ${
                  on
                    ? 'bg-[var(--figma-accent)] text-[var(--figma-text-icons-dark)]'
                    : 'bg-[var(--figma-actions-bg)] text-[var(--figma-text-icons-light)] hover:bg-[var(--figma-actions-hover)] hover:text-[var(--figma-glow)]'
                }`}
              >
                <Icon name={p.icon} size={16} />
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="flex h-[80px] w-[278px] flex-col justify-center rounded-[6px] bg-[var(--figma-actions-bg)] p-[12px]">
          <GridSlider value={config.gridSize} onChange={(size) => dispatch({ type: 'grid', size })} />
        </div>
      </div>

      <ColorStack
        palette={config.palette}
        colorCount={config.colorCount}
        onChange={(index, color) => dispatch({ type: 'color', index, color })}
      />
    </Panel>
  );
}

/* ── Space ────────────────────────────────────────────────────────── */

const QUALITY_LABEL: Record<PathQuality, string> = { high_fidelity: 'High Fidelity', balanced: 'Balanced', minimal: 'Minimal' };
const ANIMATION_LABEL: Record<Animation, string> = {
  static: 'Static',
  glitter_pixel: 'Glitter Pixel',
  pulse_breathe: 'Pulse Breathe',
  pixel_scanline: 'Pixel Scanline',
  electric_flicker: 'Electric Flicker',
  cosmic_drift: 'Cosmic Drift',
};

function backgroundLabel(mode: BackgroundMode, hasColor: boolean) {
  switch (mode) {
    case 'preserve':
      return 'Transparent';
    case 'fill':
      return hasColor ? 'Fill with Background' : 'Fill with White';
    case 'flatten':
      return 'Remove Transparency';
    case 'checker':
      return 'Checkerboard Pattern';
  }
}

/** Top-to-bottom order matches the original Figma column. */
const SHAPE_ORDER: PixelShape[] = ['hexagon', 'triangle', 'star', 'diamond', 'circle', 'square'];
const SHAPE_LABEL: Record<PixelShape, string> = {
  square: 'Square',
  circle: 'Circle',
  diamond: 'Diamond',
  star: 'Star',
  triangle: 'Triangle',
  hexagon: 'Hexagon',
};

function ShapeGlyph({ shape }: { shape: PixelShape }) {
  if (shape === 'square') return <span className="block size-[15px] bg-current" />;
  if (shape === 'circle') return <span className="block size-[15px] rounded-full bg-current" />;
  if (shape === 'diamond')
    return (
      <svg width={18} height={18} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2 22 12 12 22 2 12Z" fill="currentColor" />
      </svg>
    );
  // Drawn upright, the same way the shape is exported (the old UI flipped this column).
  return <Icon name={shape} size={18} />;
}

function ShapePicker() {
  const { state, dispatch } = useStore();
  const value = state.config.shape;
  const refs = useRef<Partial<Record<PixelShape, HTMLButtonElement | null>>>({});

  const choose = (shape: PixelShape, focus = false) => {
    if (shape !== value) playClick();
    dispatch({ type: 'patch', patch: { shape } });
    if (focus) refs.current[shape]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const i = SHAPE_ORDER.indexOf(value);
    const delta = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (delta) {
      e.preventDefault();
      choose(SHAPE_ORDER[(i + delta + SHAPE_ORDER.length) % SHAPE_ORDER.length], true);
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label="Pixel shape"
      onKeyDown={onKey}
      className="flex h-full flex-col items-center justify-between rounded-[6px] bg-[var(--figma-actions-bg)] px-[13px] py-[9px]"
    >
      {SHAPE_ORDER.map((shape) => {
        const checked = value === shape;
        return (
          <button
            key={shape}
            ref={(el) => {
              refs.current[shape] = el;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={SHAPE_LABEL[shape]}
            tabIndex={checked ? 0 : -1}
            onClick={() => choose(shape)}
            onMouseEnter={() => playHover()}
            className={`flex size-[24px] items-center justify-center rounded-[4px] transition-colors duration-150 ${
              checked ? 'text-[var(--figma-accent)]' : 'text-[var(--figma-surface)] hover:text-[#2f3036]'
            }`}
          >
            <ShapeGlyph shape={shape} />
          </button>
        );
      })}
    </div>
  );
}

function SpacePanel() {
  const { state, dispatch } = useStore();
  const { config } = state;

  return (
    <Panel className="h-[212px]">
      <div className="flex h-[188px] min-w-px grow basis-0 flex-col gap-[4px]">
        <Listbox<BackgroundMode>
          label="Background"
          value={config.background}
          options={BACKGROUNDS.map((b) => ({ value: b, label: backgroundLabel(b, !!config.backgroundColor) }))}
          onChange={(background) => dispatch({ type: 'patch', patch: { background } })}
        />
        <Listbox<PathQuality>
          label="SVG path quality"
          value={config.quality}
          options={QUALITIES.map((q) => ({ value: q, label: QUALITY_LABEL[q] }))}
          onChange={(quality) => dispatch({ type: 'patch', patch: { quality } })}
        />
        <Listbox<number>
          label="Number of colours"
          value={config.colorCount}
          options={Array.from({ length: MAX_COLORS }, (_, i) => ({ value: i + 1, label: `Colors: ${i + 1}` }))}
          onChange={(count) => dispatch({ type: 'colorCount', count })}
        />
        <Listbox<Animation>
          label="Animation"
          value={config.animation}
          options={ANIMATIONS.map((a) => ({ value: a, label: ANIMATION_LABEL[a] }))}
          onChange={(animation) => dispatch({ type: 'patch', patch: { animation } })}
          className="!h-auto min-h-[40px] grow"
        />
      </div>
      <div className="flex h-[188px] shrink-0 items-center justify-center">
        <ShapePicker />
      </div>
    </Panel>
  );
}

/* ── Mission control ──────────────────────────────────────────────── */

export function MissionControl() {
  const { state } = useStore();
  const uid = useId();
  const ids = {
    earth: { tab: `${uid}-earth-tab`, panel: `${uid}-earth-panel` },
    space: { tab: `${uid}-space-tab`, panel: `${uid}-space-panel` },
  };
  return (
    <section aria-label="Mission control" className="flex w-[370px] flex-col items-start gap-[14px]">
      <Tabs ids={ids} />
      <div id={ids[state.tab].panel} role="tabpanel" aria-labelledby={ids[state.tab].tab} className="w-full">
        {state.tab === 'earth' ? <EarthPanel /> : <SpacePanel />}
      </div>
    </section>
  );
}

