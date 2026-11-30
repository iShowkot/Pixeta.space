import { ICON } from './paths';

const VIEWBOX: Record<keyof typeof ICON, string> = {
  upload: '0 0 16 16',
  download: '0 0 16 16',
  ellipsis: '0 0 16 16',
  moon: '0 0 20 20',
  gameboy: '0 0 16 16',
  monotone: '0 0 16 16',
  electric: '0 0 16 16',
  alien: '0 0 16 16',
  updown: '0 0 20 20',
  star: '0 0 24 24',
  triangle: '0 0 24 24',
  hexagon: '0 0 24 24',
  speaker: '0 0 16 16',
  arrowA: '0 0 12 12',
  arrowB: '0 0 12 12',
  arrowC: '0 0 12 12',
  arrowD: '0 0 12 12',
  arrowE: '0 0 12 12',
  arrowF: '0 0 12 12',
  arrowG: '0 0 12 12',
  direction: '0 0 16 12',
  cross: '0 0 24 24',
  png: '0 0 20 20',
  jpeg: '0 0 20 20',
  gif: '0 0 256 256',
  clear: '0 0 18 18',
};

export type IconName = keyof typeof ICON | 'copy' | 'mute';

/** Decorative icon (aria-hidden). The control it sits in carries the accessible name. */
export function Icon({ name, size = 16, className = '' }: { name: IconName; size?: number; className?: string }) {
  const common = {
    width: size,
    height: size,
    'aria-hidden': true as const,
    focusable: 'false' as const,
    className: `block shrink-0 ${className}`,
  };
  if (name === 'copy') {
    return (
      <svg {...common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <rect width="14" height="14" x="8" y="8" rx="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
    );
  }
  if (name === 'mute') {
    return (
      <svg {...common} viewBox="0 0 16 16" fill="currentColor">
        <path d={ICON.speaker} />
        <path d="M2 2 14 14" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common} viewBox={VIEWBOX[name]} fill="currentColor" preserveAspectRatio="xMidYMid meet">
      <path d={ICON[name]} />
    </svg>
  );
}
