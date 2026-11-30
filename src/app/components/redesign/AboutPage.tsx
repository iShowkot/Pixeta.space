import React, { useEffect, useState } from 'react';
import svgPaths from "../../imports/svg-trrvlamhsr";
import { playClickSound, playHoverSound } from '../../utils/sounds';

interface AboutPageProps {
  onClose: () => void;
  isEntering?: boolean; // Control enter/exit animation state
}

// Full text content
const FULL_TEXT = `Pixeta is a fun project, I enjoyed making this. I believe you will enjoy using it! 



I will really appreciate if you say hello! So..😀`;

function Button({ onClick }: { onClick: () => void }) {
  const handleClick = () => {
    playClickSound();
    onClick();
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={playHoverSound}
      onMouseDown={(e) => e.currentTarget.blur()} // Fix: Remove focus immediately on click
      className="box-border content-stretch flex font-['Orbit:Regular',_sans-serif] gap-[2px] items-center justify-center leading-[18px] not-italic px-0 py-[3px] relative rounded-[12px] shrink-0 text-[#53bf5a] text-[13px] text-nowrap whitespace-pre transition-all duration-150 ease-out hover:scale-105 opacity-0 animate-fadeIn -mt-[12px]"
      style={{
        animationDelay: '0.3s',
        animationFillMode: 'forwards'
      }}
      data-name="button"
    >
      <p className="[text-shadow:#4dff4c_0px_2px_14px] relative shrink-0">..]</p>
      <p className="[text-shadow:#4dff4c_0px_2px_14px] relative shrink-0">💌 Say Hello!</p>
      <p className="[text-shadow:#4dff4c_0px_2px_14px] relative shrink-0">[..</p>
    </button>
  );
}

function Div({ onClick }: { onClick: () => void }) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Start typing after a dramatic pause
  useEffect(() => {
    const startDelay = setTimeout(() => {
      setHasStarted(true);
    }, 800); // 800ms dramatic pause before starting

    return () => clearTimeout(startDelay);
  }, []);

  // Typewriter effect with dramatic timing
  useEffect(() => {
    if (!hasStarted || currentIndex >= FULL_TEXT.length) {
      if (currentIndex >= FULL_TEXT.length && !isTypingComplete) {
        setIsTypingComplete(true);
        // Hide cursor after typing completes
        setTimeout(() => setShowCursor(false), 800);
      }
      return;
    }

    const currentChar = FULL_TEXT[currentIndex];
    let delay = 70; // Base typing speed - more deliberate

    // Add human-like random variation (±20ms)
    delay += Math.random() * 40 - 20;

    // Dramatic pauses for punctuation
    if (currentChar === '.' || currentChar === '!' || currentChar === '?') {
      delay += 400; // Long pause after sentences
    } else if (currentChar === ',') {
      delay += 200; // Medium pause after commas
    } else if (currentChar === '\n') {
      delay += 600; // Even longer pause at line breaks
    } else if (currentChar === ' ' && FULL_TEXT[currentIndex - 1] === '\n') {
      delay += 300; // Pause before new paragraph
    }

    const timeout = setTimeout(() => {
      setDisplayText(FULL_TEXT.slice(0, currentIndex + 1));
      setCurrentIndex(currentIndex + 1);
    }, delay);

    return () => clearTimeout(timeout);
  }, [currentIndex, hasStarted, isTypingComplete]);

  // Cursor blink effect - faster cosmic feel
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 265); // 2x faster cursor blink speed (was 530ms)

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[262px] relative shrink-0 w-full" data-name="div">
      {/* Background with noise texture using SVG filter */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <defs>
          {/* Noise filter */}
          <filter id="noiseFilter" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence baseFrequency="1 1" numOctaves="3" result="noise" seed="8612" stitchTiles="stitch" type="fractalNoise" />
            <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
            <feComponentTransfer in="alphaNoise" result="coloredNoise1">
              <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
            </feComponentTransfer>
          </filter>
          
          {/* Linear gradient for border stroke */}
          <linearGradient id="borderGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4DFF4C" />
            <stop offset="100%" stopColor="#213E20" />
          </linearGradient>
        </defs>
        
        {/* Background rectangle with noise */}
        <rect x="0" y="0" width="100%" height="100%" fill="#192123" filter="url(#noiseFilter)" />
        
        {/* Border with gradient stroke */}
        <rect 
          x="0.5" 
          y="0.5" 
          width="calc(100% - 1px)" 
          height="calc(100% - 1px)" 
          fill="none" 
          stroke="url(#borderGradient)" 
          strokeWidth="1"
        />
      </svg>

      {/* Content */}
      <div className="flex flex-col items-center size-full relative z-10">
        <div className="box-border content-stretch flex flex-col gap-[40px] h-[262px] items-center p-[32px] relative w-full" style={{ background: '#0000004f' }}>
          <div className="font-['Orbit:Regular',_sans-serif] leading-[18px] w-full not-italic relative shrink-0 text-[14px] text-white whitespace-pre-wrap">
            {/* Render text line by line with cursor inline */}
            {displayText.split('\n').map((line, i, arr) => (
              <p key={i} className="mb-0">
                {line || '\u00A0'}
                {/* Show cursor inline only on the last line while typing */}
                {i === arr.length - 1 && !isTypingComplete && showCursor && (
                  <span className="inline-block w-[2px] h-[14px] bg-[#4DFF4C] ml-[1px] align-text-bottom" />
                )}
              </p>
            ))}
          </div>
          {/* Button appears only after typing is complete */}
          {isTypingComplete && <Button onClick={onClick} />}
        </div>
      </div>
    </div>
  );
}

function GridiconsCross({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={() => {
        playClickSound();
        onClick();
      }}
      onMouseEnter={playHoverSound}
      className="relative shrink-0 size-[24px] transition-all duration-150 ease-out hover:scale-110"
      data-name="gridicons:cross"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="gridicons:cross">
          <path d={svgPaths.paa05040} fill="#53BF5A" id="Vector" className="hover:fill-[#4dff4c] transition-colors duration-150" />
        </g>
      </svg>
    </button>
  );
}

function Modal({ onClose, onSayHello }: { onClose: () => void; onSayHello: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[26px] items-center w-full max-w-[377px] px-[20px]" data-name="modal">
      <Div onClick={onSayHello} />
      <GridiconsCross onClick={onClose} />
    </div>
  );
}

function Overlay({ isEntering }: { isEntering: boolean }) {
  return (
    <div 
      className={`backdrop-blur-[7px] backdrop-filter bg-[rgba(0,0,0,0.5)] size-full ${
        isEntering ? 'warp-backdrop-enter' : 'warp-backdrop-exit'
      }`}
      data-name="overlay" 
    />
  );
}

export default function AboutPage({ onClose, isEntering = true }: AboutPageProps) {
  // Handle ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSayHello = () => {
    window.open('https://www.linkedin.com/in/shawonn/', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 🚀 Backdrop with dramatic warp animation */}
      <Overlay isEntering={isEntering} />
      
      {/* 🌌 Centered modal content with teleport effect + particle burst */}
      <div className={`absolute inset-0 flex items-center justify-center ${
        isEntering ? 'warp-content-enter warp-particle-burst' : 'warp-content-exit'
      }`}>
        <Modal onClose={onClose} onSayHello={handleSayHello} />
      </div>
    </div>
  );
}