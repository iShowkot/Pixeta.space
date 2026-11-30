import { useEffect, useState } from 'react';
import { onAnnounce } from '../lib/announce';

/** Polite live region. Repeated identical messages are still re-announced. */
export function LiveRegion() {
  const [msg, setMsg] = useState({ text: '', n: 0 });
  useEffect(
    () =>
      onAnnounce((text) => {
        setMsg((m) => ({ text, n: m.n + 1 }));
      }),
    [],
  );
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      <span key={msg.n}>{msg.text}</span>
    </div>
  );
}

/** "..]SVG copied to your clipboard..[" style toast. */
export function NoticeToast({ message, tone = 'ok' }: { message: string; tone?: 'ok' | 'error' }) {
  return (
    <div className="relative bg-[#192123]">
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[-0.5px] border ${tone === 'error' ? 'border-[#ff6b6b]' : 'border-[var(--figma-glow)]'}`}
      />
      <p
        aria-hidden="true"
        className={`px-[24px] py-[20px] font-orbit text-[14px] leading-[18px] whitespace-pre ${
          tone === 'error' ? 'text-[#ff9b9b]' : 'text-[var(--figma-glow)]'
        }`}
      >
        {message}
      </p>
    </div>
  );
}

/** GIF progress toast with a working cancel button. */
export function ProgressToast({ label, progress, onCancel }: { label: string; progress: number; onCancel?: () => void }) {
  const pct = Math.round(progress * 100);
  return (
    <div className="relative h-[58px] w-[360px] overflow-hidden rounded-[2px]">
      <div
        aria-hidden="true"
        className="absolute inset-[-150%]"
        style={{
          background: 'conic-gradient(from 0deg, #4dff4c, #108317, #4dff4c, #108317, #4dff4c)',
          animation: 'rotate-border 3s linear infinite',
        }}
      />
      <div aria-hidden="true" className="absolute inset-[1px] rounded-[1px] bg-[#192123]" />
      <div className="relative flex size-full items-center justify-between px-[24px]">
        <span role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="sr-only" />
        <p aria-hidden="true" className="font-orbit text-[14px] leading-[18px] whitespace-pre text-[var(--figma-glow)]">
          {`${label}.. ..]${pct}%[..`}
        </p>
        {onCancel && (
          <button
            type="button"
            aria-label="Cancel GIF"
            onClick={onCancel}
            className="rounded-[8px] px-[6px] py-[3px] font-orbit text-[13px] text-[var(--figma-text-icons-light)] hover:text-[var(--figma-glow)]"
          >
            cancel
          </button>
        )}
      </div>
    </div>
  );
}
