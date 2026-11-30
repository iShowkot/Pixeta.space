import { useEffect, useRef, useState } from 'react';
import { Icon } from '../icons/Icon';
import { normalizeHex } from '../lib/color';
import { playClick, playHover } from '../lib/sound';
import { ColorPicker } from './ColorPicker';

interface ColorStackProps {
  palette: (string | null)[];
  colorCount: number;
  onChange: (index: number, color: string | null) => void;
}

function radius(index: number, count: number) {
  if (count === 1) return 'rounded-[99px]';
  if (index === 0) return 'rounded-t-[99px] rounded-b-[4px]';
  if (index === count - 1) return 'rounded-b-[99px] rounded-t-[4px]';
  return 'rounded-[4px]';
}

/** Vertical stack of 1–4 palette swatches (Earth tab). */
export function ColorStack({ palette, colorCount, onChange }: ColorStackProps) {
  const [editing, setEditing] = useState<number | null>(null);
  const swatchRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editing === null) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setEditing(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [editing]);
  const slots = Array.from({ length: colorCount }, (_, i) => normalizeHex(palette[i]));

  const closePicker = () => {
    const i = editing;
    setEditing(null);
    if (i !== null) swatchRefs.current[i]?.focus();
  };

  return (
    <div ref={rootRef} className="relative h-[188px] w-[64px] shrink-0">
      <div role="group" aria-label="Palette colours" className="flex size-full flex-col items-center justify-center gap-px rounded-[6px] bg-[var(--figma-actions-bg)] p-[12px]">
        {slots.map((color, i) => {
          const name = `Colour ${i + 1}, ${color ?? 'empty'}`;
          return (
            <div
              key={`${colorCount}-${i}`}
              className="group relative w-full min-h-px grow basis-0"
              style={{ animation: `swatchAppear 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.05}s both` }}
            >
              <button
                ref={(el) => {
                  swatchRefs.current[i] = el;
                }}
                type="button"
                aria-label={name}
                aria-haspopup="dialog"
                aria-expanded={editing === i}
                aria-keyshortcuts={color ? 'Delete' : undefined}
                onClick={() => {
                  playClick();
                  setEditing(editing === i ? null : i);
                }}
                onKeyDown={(e) => {
                  if ((e.key === 'Delete' || e.key === 'Backspace') && color) {
                    e.preventDefault();
                    playClick();
                    onChange(i, null);
                  }
                }}
                onMouseEnter={() => playHover()}
                className={`focus-inset relative block size-full overflow-hidden ${radius(i, colorCount)} ${color ? '' : 'checkerboard'}`}
                style={color ? { backgroundColor: color } : undefined}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 border-2 transition-colors duration-200 ${radius(i, colorCount)} ${
                    editing === i ? 'border-[var(--figma-glow)]' : 'border-[var(--figma-surface)] group-hover:border-[var(--figma-accent)]'
                  }`}
                />
              </button>
              {color && (
                <button
                  type="button"
                  tabIndex={-1}
                  aria-label={`Clear colour ${i + 1}`}
                  onClick={() => {
                    playClick();
                    onChange(i, null);
                  }}
                  className="pointer-events-none absolute left-1/2 top-[2px] z-20 flex size-[max(16px,calc(24px/var(--s,1)))] -translate-x-1/2 -translate-y-[calc(max(0px,24px/var(--s,1)-16px)/2)] items-center justify-center rounded-full opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100"
                >
                  <span className="relative flex size-[16px] items-center justify-center rounded-full border border-black bg-white">
                    <Icon name="clear" size={18} className="text-[#D40004]" />
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {editing !== null && (
        <div className="absolute right-[calc(100%+8px)] top-[-72px] z-[60]">
          <ColorPicker
            label={`Edit colour ${editing + 1}`}
            value={slots[editing]}
            onChange={(hex) => onChange(editing, hex)}
            onClear={() => {
              onChange(editing, null);
              closePicker();
            }}
            onClose={closePicker}
          />
        </div>
      )}
    </div>
  );
}
