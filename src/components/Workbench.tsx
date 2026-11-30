import { useCallback, useEffect, useId, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { toast } from 'sonner';
import { Icon } from '../icons/Icon';
import { announce } from '../lib/announce';
import {
  EXPORT_SIZES,
  baseName,
  copyText,
  exportSizeLabel,
  gifTask,
  jpegBlob,
  pngBlob,
  resolveSize,
  saveBlob,
  svgBlob,
  type ExportSize,
  type GifTask,
} from '../lib/export';
import { gridToSvg } from '../lib/svg';
import { ACCEPT, SourceError, loadSource, releaseSource } from '../lib/source';
import { playClick, playHover } from '../lib/sound';
import { useReducedMotion } from '../state/hooks';
import { useStore } from '../state/store';
import { NoticeToast, ProgressToast } from './Feedback';
import { Listbox } from './Listbox';
import { OriginalPreview, PixelPreview } from './Preview';

const BTN =
  'group flex h-[32px] items-center justify-center gap-[8px] px-[16px] font-orbit text-[12px] leading-[18px] whitespace-pre transition-colors duration-150 ease-out bg-[var(--figma-actions-bg)] text-[var(--figma-text-icons-light)] enabled:hover:bg-[var(--figma-actions-hover)] enabled:hover:text-[var(--figma-glow)] disabled:cursor-not-allowed disabled:opacity-50';

function notice(message: string, tone: 'ok' | 'error' = 'ok') {
  toast.custom(() => <NoticeToast message={message} tone={tone} />, { duration: tone === 'error' ? 5000 : 2200, position: 'top-center' });
  announce(message.replace(/[.[\]]{2,}/g, ' ').trim());
}

/* ── File loading ─────────────────────────────────────────────────── */

export function useFileLoader() {
  const { state, dispatch } = useStore();
  const token = useRef(0);
  const current = useRef(state.source);
  current.current = state.source;

  useEffect(() => () => releaseSource(current.current), []);

  return useCallback(
    async (file: File | undefined | null) => {
      if (!file) return;
      const mine = ++token.current;
      dispatch({ type: 'loading' });
      announce(`Loading ${file.name}`);
      try {
        const source = await loadSource(file);
        if (mine !== token.current) {
          releaseSource(source); // a newer file won the race
          return;
        }
        releaseSource(current.current);
        dispatch({ type: 'loaded', source });
        announce(`${file.name} loaded and pixelated.`);
      } catch (e) {
        if (mine !== token.current) return;
        dispatch({ type: 'loadFailed' });
        notice(e instanceof SourceError ? e.message : "That file couldn't be loaded.", 'error');
      }
    },
    [dispatch],
  );
}

/* ── Export ───────────────────────────────────────────────────────── */

function ExportControls() {
  const { state, dispatch, result } = useStore();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const gifRef = useRef<GifTask | null>(null);
  const disabled = !result;
  const { config, source, exportSize } = state;
  const size = source ? resolveSize(exportSize, source.width, source.height) : 512;
  const name = baseName(source?.name);

  useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector<HTMLElement>('[role="group"] button')?.focus();
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  useEffect(() => () => gifRef.current?.cancel(), []);

  const done = (message: string) => {
    dispatch({ type: 'attempt' });
    notice(message);
  };

  const run = async (kind: 'svg' | 'png' | 'jpeg' | 'gif' | 'copy') => {
    if (!result) return;
    playClick();
    setOpen(false);
    try {
      if (kind === 'svg') {
        saveBlob(svgBlob(result, config, size), `${name}.svg`);
        done('..]SVG downloaded..[');
      } else if (kind === 'png') {
        saveBlob(await pngBlob(result, config, size), `${name}.png`);
        done('..]PNG downloaded..[');
      } else if (kind === 'jpeg') {
        saveBlob(await jpegBlob(result, config, size), `${name}.jpg`);
        done('..]JPEG downloaded..[');
      } else if (kind === 'copy') {
        const ok = await copyText(gridToSvg(result, config, { size }));
        if (ok) done('..]SVG Copied to your clipboard..[');
        else notice("Couldn't copy. Try the SVG download instead.", 'error');
      } else {
        gifRef.current?.cancel();
        const id = `gif-${Date.now()}`;
        const label = 'Generating GIF';
        const show = (p: number, cancel?: () => void) =>
          toast.custom(() => <ProgressToast label={label} progress={p} onCancel={cancel} />, { id, duration: Infinity, position: 'top-center' });
        announce('Generating GIF.');
        let last = -1;
        const task = gifTask(result, config, Math.min(size, 1024), (p) => {
          if (Math.round(p * 100) !== last) {
            last = Math.round(p * 100);
            show(p, () => task.cancel());
          }
        });
        gifRef.current = task;
        show(0, () => task.cancel());
        try {
          const blob = await task.promise;
          toast.dismiss(id);
          saveBlob(blob, `${name}.gif`);
          done('..]GIF downloaded..[');
        } catch (e) {
          toast.dismiss(id);
          if (e instanceof DOMException && e.name === 'AbortError') notice('..]GIF cancelled..[');
          else throw e;
        } finally {
          if (gifRef.current === task) gifRef.current = null;
        }
      }
    } catch (e) {
      notice(e instanceof Error ? e.message : 'Export failed.', 'error');
    }
  };

  const item = (kind: 'png' | 'jpeg' | 'gif' | 'copy', label: string, accessible: string, icon: ReactNode) => (
    <button type="button" aria-label={accessible} onClick={() => run(kind)} onMouseEnter={() => playHover()} className={`${BTN} h-[32px] w-[88px] rounded-[12px] px-[12px]`}>
      {icon}
      {label}
    </button>
  );

  return (
    <div ref={rootRef} className="relative flex items-center gap-[2px]">
      <button
        type="button"
        disabled={disabled}
        aria-label={`Download SVG, ${size} pixels`}
        onClick={() => run('svg')}
        onMouseEnter={() => !disabled && playHover()}
        className={`${BTN} rounded-l-[12px] rounded-r-[4px]`}
      >
        <Icon name="download" />
        SVG
      </button>
      <button
        ref={toggleRef}
        type="button"
        disabled={disabled}
        aria-label="More export options"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          playClick();
          setOpen((o) => !o);
        }}
        onMouseEnter={() => !disabled && playHover()}
        className={`flex size-[32px] items-center justify-center rounded-l-[4px] rounded-r-[12px] transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
          open
            ? 'bg-[var(--figma-accent)] text-[var(--figma-surface)]'
            : 'bg-[var(--figma-actions-bg)] text-[var(--figma-text-icons-light)] enabled:hover:bg-[var(--figma-actions-hover)] enabled:hover:text-[var(--figma-glow)]'
        }`}
      >
        <Icon name="ellipsis" />
      </button>

      {open && !disabled && (
        <div
          id={menuId}
          role="group"
          aria-label="Export options"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.preventDefault();
              setOpen(false);
              toggleRef.current?.focus();
            }
          }}
          className="absolute right-0 top-[36px] z-50 flex flex-col gap-[4px] rounded-[6px] border border-[var(--figma-accent)] bg-[var(--figma-surface)] p-[8px] shadow-[-24px_28px_28px_0px_rgba(0,0,0,0.29)]"
        >
          <div>
            <Listbox<ExportSize>
              label="Export size"
              variant="select"
              value={exportSize}
              options={EXPORT_SIZES.map((s) => ({ value: s, label: exportSizeLabel(s) }))}
              onChange={(s) => dispatch({ type: 'exportSize', size: s })}
            />
          </div>
          <div className="flex w-[180px] flex-wrap gap-[4px]">
            {item('png', 'PNG', 'Download PNG', <Icon name="png" />)}
            {item('jpeg', 'JPEG', 'Download JPEG', <Icon name="jpeg" />)}
            {item('gif', 'GIF', 'Download GIF', <Icon name="gif" />)}
            {item('copy', 'Copy', 'Copy SVG code', <Icon name="copy" />)}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Canvas ───────────────────────────────────────────────────────── */

const PROMPT = '<  u p l o a d   s o m e t h i n g  >';

function TypingPrompt() {
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? PROMPT.length : 0);
  useEffect(() => {
    if (reduced) {
      setN(PROMPT.length);
      return;
    }
    const t = setInterval(() => setN((i) => (i >= PROMPT.length ? 0 : i + 1)), 100);
    return () => clearInterval(t);
  }, [reduced]);
  return (
    <p aria-hidden="true" className="w-[312px] font-orbit text-[12px] whitespace-pre text-white">
      {PROMPT.slice(0, n)}
      <span className="motion-safe:animate-[blink_1s_steps(1)_infinite]">|</span>
    </p>
  );
}

function CanvasPanel({ onPick, onFile }: { onPick: () => void; onFile: (f: File | undefined) => void }) {
  const { state, result } = useStore();
  const [dragging, setDragging] = useState(false);
  const depth = useRef(0);

  const dragProps = {
    onDragEnter: (e: DragEvent) => {
      e.preventDefault();
      depth.current++;
      setDragging(true);
    },
    onDragOver: (e: DragEvent) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    },
    onDragLeave: () => {
      depth.current = Math.max(0, depth.current - 1);
      if (depth.current === 0) setDragging(false);
    },
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      depth.current = 0;
      setDragging(false);
      onFile(e.dataTransfer.files?.[0]);
    },
  };

  const dropOverlay = dragging && (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-[15px] bg-[#53BF5A]/20 outline-2 outline-dashed outline-[var(--figma-glow)]">
      <span className="font-orbit text-[14px] text-[var(--figma-glow)]">Drop file to upload</span>
    </div>
  );

  if (!state.source) {
    return (
      <div {...dragProps} className="relative h-[212px] w-[426px] rounded-[15px] bg-[var(--figma-actions-bg)]">
        <button
          type="button"
          onClick={() => {
            playClick();
            onPick();
          }}
          className="relative flex size-full items-center justify-center rounded-[15px] transition-opacity duration-150 hover:opacity-90"
        >
          <span aria-hidden="true" className="noise pointer-events-none absolute inset-0 rounded-[15px] opacity-[0.35]" />
          <TypingPrompt />
          <span className="sr-only">Upload something: choose an image or SVG, or drop a file here</span>
        </button>
        {dropOverlay}
        {state.loading && <Busy />}
      </div>
    );
  }

  return (
    <div {...dragProps} className="relative h-[212px] w-[426px] rounded-[15px] bg-[var(--figma-actions-bg)]">
      <div className="flex size-full items-center justify-center gap-[2.2px]">
        <figure className="m-0 flex size-[212px] shrink-0 items-center justify-center overflow-hidden rounded-l-[16.5px] bg-white/80">
          <OriginalPreview source={state.source} />
        </figure>
        <figure className="m-0 flex size-[212px] shrink-0 items-center justify-center overflow-hidden rounded-r-[16.5px] bg-white">
          {result && <PixelPreview grid={result} config={state.config} />}
        </figure>
      </div>
      {dropOverlay}
      {state.loading && <Busy />}
    </div>
  );
}

function Busy() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center rounded-[15px] bg-[#4d4d56]/80">
      <div className="flex items-center gap-2 text-white">
        <span className="size-4 rounded-full border-2 border-[#53BF5A] border-t-transparent motion-safe:animate-spin" />
        <span className="font-orbit text-[12px]">Processing...</span>
      </div>
    </div>
  );
}

/* ── Workbench ────────────────────────────────────────────────────── */

export function Workbench() {
  const inputRef = useRef<HTMLInputElement>(null);
  const loadFile = useFileLoader();
  const inputId = useId();
  const pick = () => inputRef.current?.click();

  return (
    <section aria-label="Workbench" className="relative flex flex-col items-start gap-[14px]">
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={ACCEPT}
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
        onChange={(e) => {
          void loadFile(e.target.files?.[0]);
          e.target.value = ''; // allow choosing the same file again
        }}
      />
      <div className="flex w-full items-center justify-between">
        <button
          type="button"
          onClick={() => {
            playClick();
            pick();
          }}
          onMouseEnter={() => playHover()}
          className={`${BTN} rounded-[12px]`}
        >
          <Icon name="upload" />
          Upload
        </button>
        <ExportControls />
      </div>
      <CanvasPanel onPick={pick} onFile={(f) => void loadFile(f)} />
    </section>
  );
}
