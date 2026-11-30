import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { hsvToRgb, normalizeHex, parseColor, rgbToHsv, toHex, type HSV } from '../lib/color';

const PRESETS = [
  '#FF0000', '#FF8000', '#FFFF00', '#80FF00', '#00FF00', '#00FF80', '#00FFFF', '#0080FF',
  '#0000FF', '#8000FF', '#FF00FF', '#FF0080', '#FFFFFF', '#CCCCCC', '#999999', '#666666',
  '#333333', '#000000', '#FF6B35', '#4ECDC4',
];

interface ColorPickerProps {
  label: string;
  value: string | null;
  onChange: (hex: string) => void;
  onClear: () => void;
  onClose: () => void;
}

const toHsv = (value: string | null): HSV => rgbToHsv(parseColor(value) ?? [255, 0, 238]);

/** Popover colour editor. Fully keyboard operable; Escape closes and returns focus. */
export function ColorPicker({ label, value, onChange, onClear, onClose }: ColorPickerProps) {
  const id = useId();
  const [hsv, setHsv] = useState<HSV>(() => toHsv(value));
  const [hexText, setHexText] = useState(() => normalizeHex(value) ?? '#FF00EE');
  const areaRef = useRef<HTMLDivElement>(null);
  const hexRef = useRef<HTMLInputElement>(null);
  const hex = toHex(hsvToRgb(hsv));

  useEffect(() => {
    hexRef.current?.focus();
    hexRef.current?.select();
  }, []);

  const commit = (next: HSV) => {
    setHsv(next);
    const h = toHex(hsvToRgb(next));
    setHexText(h);
    onChange(h);
  };

  const fromPointer = (e: PointerEvent) => {
    const rect = areaRef.current!.getBoundingClientRect();
    const s = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * 100;
    const v = Math.max(0, Math.min(1, 1 - (e.clientY - rect.top) / rect.height)) * 100;
    commit({ ...hsv, s, v });
  };

  const onAreaKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    const moves: Record<string, Partial<HSV>> = {
      ArrowRight: { s: Math.min(100, hsv.s + step) },
      ArrowLeft: { s: Math.max(0, hsv.s - step) },
      ArrowUp: { v: Math.min(100, hsv.v + step) },
      ArrowDown: { v: Math.max(0, hsv.v - step) },
    };
    const m = moves[e.key];
    if (m) {
      e.preventDefault();
      commit({ ...hsv, ...m });
    }
  };

  return (
    <div
      role="dialog"
      aria-labelledby={`${id}-title`}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.stopPropagation();
          onClose();
        }
      }}
      className="w-64 rounded-lg border border-gray-300 bg-white p-4 text-[#192123] shadow-lg [&_*:focus-visible]:outline-[#0b6b14]"
    >
      <h2 id={`${id}-title`} className="sr-only">
        {label}
      </h2>
      <div className="mb-4">
        <div className="mb-2 h-8 w-full rounded border border-gray-300" style={{ backgroundColor: hex }} aria-hidden="true" />
        <div className="flex items-center gap-2">
          <label htmlFor={`${id}-hex`} className="sr-only">
            Hex colour
          </label>
          <input
            ref={hexRef}
            id={`${id}-hex`}
            type="text"
            inputMode="text"
            spellCheck={false}
            autoComplete="off"
            value={hexText}
            aria-invalid={normalizeHex(hexText) === null}
            onChange={(e) => {
              setHexText(e.target.value);
              const parsed = normalizeHex(e.target.value.startsWith('#') ? e.target.value : `#${e.target.value}`);
              if (parsed) {
                setHsv(toHsv(parsed));
                onChange(parsed);
              }
            }}
            onBlur={() => setHexText(hex)}
            className="min-w-0 flex-1 rounded border border-gray-400 px-2 py-1 font-mono text-sm text-[#192123]"
          />
          <button
            type="button"
            onClick={onClear}
            className="rounded bg-gray-100 px-3 py-1 text-xs text-[#a30003] transition-colors hover:bg-gray-200"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded bg-gray-100 px-3 py-1 text-xs text-[#192123] transition-colors hover:bg-gray-200"
          >
            Done
          </button>
        </div>
      </div>

      <div
        ref={areaRef}
        role="slider"
        tabIndex={0}
        aria-label="Saturation and brightness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(hsv.s)}
        aria-valuetext={`Saturation ${Math.round(hsv.s)}%, brightness ${Math.round(hsv.v)}%. Arrow keys adjust.`}
        onKeyDown={onAreaKey}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e);
        }}
        onPointerMove={(e) => e.buttons === 1 && fromPointer(e)}
        className="relative mb-4 h-32 w-full cursor-crosshair touch-none rounded"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h}, 100%, 50%))` }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,.6)]"
          style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, backgroundColor: hex }}
        />
      </div>

      <label htmlFor={`${id}-hue`} className="sr-only">
        Hue
      </label>
      <input
        id={`${id}-hue`}
        type="range"
        min={0}
        max={359}
        value={Math.round(hsv.h)}
        aria-valuetext={`Hue ${Math.round(hsv.h)} degrees`}
        onChange={(e) => commit({ ...hsv, h: Number(e.target.value) })}
        className="mb-4 h-4 w-full cursor-pointer appearance-none rounded [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-transparent [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_rgba(0,0,0,.6)]"
        style={{ background: 'linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)' }}
      />

      <div role="group" aria-label="Preset colours" className="mb-1 grid grid-cols-8 gap-1">
        {PRESETS.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={c}
            aria-pressed={hex === c}
            onClick={() => commit(rgbToHsv(parseColor(c)!))}
            className="size-6 rounded border border-gray-400 transition-colors hover:border-gray-700"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
    </div>
  );
}
