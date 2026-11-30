import { memo, useId } from 'react';
import { GRID_MAX, GRID_MIN } from '../lib/config';
import { playClick, playHover } from '../lib/sound';

const SEGMENTS = 47;
const FROM = [0x57, 0xdc, 0x5c];
const TO = [0x30, 0x69, 0x32];

const segmentColors = Array.from({ length: SEGMENTS }, (_, i) => {
  const t = i / (SEGMENTS - 1);
  const c = FROM.map((f, k) => Math.round(f + (TO[k] - f) * t));
  return `rgb(${c.join(',')})`;
});

const Track = memo(function Track({ active }: { active: number }) {
  return (
    <>
      {segmentColors.map((color, i) => (
        <span
          key={i}
          className="h-full min-w-px grow basis-0 rounded-[99px] transition-colors duration-200 ease-out"
          style={{ backgroundColor: i < active ? color : '#2b363c' }}
        />
      ))}
    </>
  );
});

export function GridSlider({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  const id = useId();
  const pct = (value - GRID_MIN) / (GRID_MAX - GRID_MIN);
  const active = Math.round(pct * SEGMENTS);

  return (
    <div className="flex w-full flex-col gap-[4px]">
      <div className="flex w-full items-start justify-between font-orbit text-[12px] leading-[18px]">
        <label htmlFor={id} className="text-[var(--figma-text-icons-light)]">
          Grid Size
        </label>
        <output htmlFor={id} className="text-[var(--figma-value)]" aria-hidden="true">
          {value}x{value}
        </output>
      </div>
      <div className="relative h-[32px] w-full">
        <input
          id={id}
          type="range"
          min={GRID_MIN}
          max={GRID_MAX}
          step={1}
          value={value}
          aria-valuetext={`${value} by ${value} pixels`}
          onChange={(e) => onChange(Number(e.target.value))}
          onPointerDown={() => playClick()}
          onMouseEnter={() => playHover()}
          className="peer absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none opacity-0 [&::-moz-range-thumb]:h-[32px] [&::-moz-range-thumb]:w-[4px] [&::-webkit-slider-thumb]:h-[32px] [&::-webkit-slider-thumb]:w-[4px] [&::-webkit-slider-thumb]:appearance-none"
        />
        <div
          aria-hidden="true"
          className="relative flex size-full items-center gap-[2px] rounded-[6px] border border-[#55db54] bg-[#012a26] p-[4px] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--figma-glow)]"
        >
          <Track active={active} />
          <span
            className="pointer-events-none absolute top-0 flex h-[32px] -translate-x-1/2 items-center"
            style={{ left: `${3 + pct * 94}%` }}
          >
            <span className="h-[24px] w-[4px] rounded-[99px] bg-[#53d553] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
          </span>
        </div>
      </div>
    </div>
  );
}
