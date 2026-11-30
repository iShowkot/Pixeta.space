import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '../icons/Icon';
import { playClick, playHover } from '../lib/sound';

export interface Option<T extends string | number> {
  value: T;
  label: string;
}

interface ListboxProps<T extends string | number> {
  /** Accessible name, e.g. "Background". Read before the value. */
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  /** 'pill' = Space-tab dropdowns, 'select' = export size picker. */
  variant?: 'pill' | 'select';
  className?: string;
  disabled?: boolean;
}

export function Listbox<T extends string | number>({
  label,
  options,
  value,
  onChange,
  variant = 'pill',
  className = '',
  disabled = false,
}: ListboxProps<T>) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeahead = useRef({ text: '', at: 0 });
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const selected = options[selectedIndex];

  useEffect(() => {
    if (!open) return;
    setActive(selectedIndex);
    listRef.current?.focus();
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, selectedIndex]);

  useEffect(() => {
    if (open) listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };

  const choose = (index: number) => {
    const opt = options[index];
    if (!opt) return;
    playClick();
    onChange(opt.value);
    close();
  };

  const onButtonKey = (e: KeyboardEvent) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      playClick();
      setOpen(true);
    }
  };

  const onListKey = (e: KeyboardEvent) => {
    const last = options.length - 1;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActive((i) => Math.min(last, i + 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        break;
      case 'Home':
        e.preventDefault();
        setActive(0);
        break;
      case 'End':
        e.preventDefault();
        setActive(last);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        choose(active);
        break;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        close();
        break;
      case 'Tab':
        close(false);
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          const now = Date.now();
          const t = typeahead.current;
          t.text = now - t.at > 600 ? e.key.toLowerCase() : t.text + e.key.toLowerCase();
          t.at = now;
          const hit = options.findIndex((o) => o.label.toLowerCase().replace(/^[^a-z0-9]+/, '').startsWith(t.text));
          if (hit >= 0) setActive(hit);
        }
    }
  };

  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const isSelect = variant === 'select';

  const triggerBase = isSelect
    ? 'h-[32px] w-full justify-between rounded-[6px] px-[24px]'
    : 'h-full w-full justify-center rounded-[6px] px-[24px]';

  return (
    <div ref={rootRef} className={`relative ${isSelect ? 'h-[32px]' : 'h-[40px]'} ${className}`}>
      <span id={labelId} className="sr-only">
        {label}
      </span>
      <button
        ref={buttonRef}
        id={`${id}-button`}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-labelledby={`${labelId} ${id}-button`}
        onClick={() => {
          playClick();
          setOpen((o) => !o);
        }}
        onKeyDown={onButtonKey}
        onMouseEnter={() => !open && playHover()}
        className={`group flex items-center gap-[8px] overflow-hidden font-orbit text-[12px] leading-[18px] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${triggerBase} ${
          open
            ? `${isSelect ? '' : '!h-[32px] !rounded-[99px]'} bg-[var(--figma-accent)] text-[var(--figma-text-icons-dark)] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)]`
            : 'bg-[var(--figma-actions-bg)] text-[var(--figma-text-icons-light)] hover:bg-[var(--figma-actions-hover)] hover:text-[var(--figma-glow)] focus-visible:bg-[var(--figma-actions-hover)] focus-visible:text-[var(--figma-glow)]'
        }`}
      >
        <span className="truncate whitespace-pre">{selected?.label}</span>
        <span className="relative size-[16px] shrink-0 overflow-hidden">
          <Icon name="updown" size={20} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        </span>
      </button>

      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${id}-opt-${active}`}
          onKeyDown={onListKey}
          className={`absolute left-0 z-50 flex w-full flex-col gap-[4px] border border-[var(--figma-accent)] bg-[var(--figma-surface)] p-[8px] outline-none ${
            isSelect ? 'top-[36px] rounded-[16px]' : 'top-[32px] rounded-[16px] shadow-[0px_4px_36px_0px_rgba(83,191,90,0.8),-24px_28px_28px_0px_rgba(0,0,0,0.29)]'
          } max-h-[260px] overflow-y-auto`}
        >
          {options.map((opt, i) => {
            const isActive = i === active;
            const isSelected = i === selectedIndex;
            return (
              <li
                key={String(opt.value)}
                id={`${id}-opt-${i}`}
                data-index={i}
                role="option"
                aria-selected={isSelected}
                onPointerEnter={() => {
                  setActive(i);
                  playHover();
                }}
                onClick={() => choose(i)}
                className={`flex h-[32px] shrink-0 cursor-pointer items-center justify-center gap-[6px] rounded-[12px] px-[16px] font-orbit text-[12px] leading-[18px] transition-colors duration-150 ${
                  isActive
                    ? 'bg-[var(--figma-actions-hover)] text-[var(--figma-glow)] outline outline-1 outline-[var(--figma-glow)]'
                    : 'bg-[var(--figma-actions-bg)] text-[var(--figma-text-icons-light)]'
                }`}
              >
                {isSelected && <span aria-hidden="true">✓</span>}
                <span className="truncate">{opt.label}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
