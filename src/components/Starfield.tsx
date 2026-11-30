import { memo, useMemo, type CSSProperties } from 'react';
import { useReducedMotion } from '../state/hooks';

const STAR_COUNT = 360;

/** Keyframes for the 90 drift directions + fades. Built once per page load. */
function buildKeyframes(): string {
  let css = '';
  for (let i = 1; i <= 10; i++) {
    const start = Math.floor(Math.random() * 20);
    css += `@keyframes star-fade${i}{${start}%{opacity:0}${start + 10}%{opacity:1}100%{opacity:1}}`;
  }
  for (let i = 0; i < 90; i++) {
    const angle = i * 4;
    const rad = (Math.PI * 2 * angle) / 360;
    css += `@keyframes star-move${angle}{100%{transform:translate(${(80 * Math.cos(rad)).toFixed(2)}vw,${(80 * Math.sin(rad)).toFixed(2)}vh)}}`;
  }
  css +=
    '@keyframes star-twinkle{0%{opacity:1;transform:scale(1);box-shadow:0 0 20px 0 rgba(255,255,255,.8)}50%{opacity:.4;transform:scale(.8);box-shadow:0 0 5px 0 rgba(255,255,255,.3)}100%{opacity:1;transform:scale(1.2);box-shadow:0 0 30px 0 rgba(255,255,255,1)}}';
  return css;
}

interface Star {
  style: CSSProperties;
}

function makeStars(animated: boolean): Star[] {
  return Array.from({ length: STAR_COUNT }, (_, i) => {
    const size = Math.round(Math.random()) + 1;
    const type = Math.random();
    const brightness = type < 0.3 ? 0.3 + Math.random() * 0.4 : type < 0.8 ? 0.7 + Math.random() * 0.2 : 0.9 + Math.random() * 0.1;
    const glow = type < 0.3 ? 5 + Math.random() * 10 : type < 0.8 ? 10 + Math.random() * 15 : 20 + Math.random() * 25;
    const base: CSSProperties = {
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: '100%',
      background: 'white',
      boxShadow: `0 0 ${glow}px 0 rgba(255,255,255,${brightness})`,
    };
    if (!animated) {
      return { style: { ...base, top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, opacity: brightness } };
    }
    const duration = Math.random() * 80000 + 20000;
    const angle = (i - (i % 4)) % 360;
    const fade = Math.floor(Math.random() * 10) + 1;
    const twinkle = type >= 0.8 ? `, star-twinkle ${2000 + Math.random() * 3000}ms ease-in-out infinite alternate` : '';
    return {
      style: {
        ...base,
        top: '50%',
        left: '50%',
        opacity: 0,
        animation: `star-move${angle} ${duration}ms linear infinite, star-fade${fade} ${duration}ms linear infinite${twinkle}`,
        animationDelay: '-30s, -30s',
      },
    };
  });
}

const BACKGROUND = `
  linear-gradient(to bottom right, #012710 0%, #000 45%) bottom right / 50% 50% no-repeat,
  linear-gradient(to bottom left, #012710 0%, #000 45%) bottom left / 50% 50% no-repeat,
  linear-gradient(to top left, #012710 0%, #000 45%) top left / 50% 50% no-repeat,
  linear-gradient(to top right, #012710 0%, #000 45%) top right / 50% 50% no-repeat`;

/** Decorative animated starfield behind the app. Static when the user prefers reduced motion. */
export const Starfield = memo(function Starfield() {
  const reduced = useReducedMotion();
  const keyframes = useMemo(buildKeyframes, []);
  const stars = useMemo(() => makeStars(!reduced), [reduced]);
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden" style={{ background: BACKGROUND }}>
      {!reduced && <style>{keyframes}</style>}
      {stars.map((s, i) => (
        <span key={i} style={s.style} />
      ))}
    </div>
  );
});
