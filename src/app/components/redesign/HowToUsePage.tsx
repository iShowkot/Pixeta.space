import React, { useEffect, useState, useRef } from 'react';
import svgPaths from "../../imports/svg-trrvlamhsr";
import { playClickSound, playHoverSound } from '../../utils/sounds';

interface HowToUsePageProps {
  onClose: () => void;
  isEntering?: boolean; // Control enter/exit animation state
}

// Full text content - comprehensive guide to using Pixeta
const FULL_TEXT = `Welcome to Pixeta! 🚀 Your cosmic pixelated icon generator.

Here's how to create amazing pixelated icons:

1. Upload Your Image
   - Click the canvas to upload, or drag & drop files directly
   - Supports SVG icons and raster images (PNG, JPEG)

2. Choose Your Mission Control Tab

Earth Tab 🌍 - Pixel Perfect Controls:
- Grid Size: 8-80px range with adaptive sizing. Sweet spot: 16-24!
- Pixel Shape: Square (retro), Round (modern), Diamond (geometric), Cross (unique)
- Color Palette: Add up to 8 colors with live sync across tabs
- Smooth slider dragging for precise adjustments

Space Tab 🚀 - Advanced Settings:
- Transparency Mode: Preserve original, Fill White background, or Fill Black
- Path Quality: Precise (high detail), Balanced (recommended), Simple (minimalist)
- Real-time sync with Earth tab settings

3. Download Your Creation
   - PNG: Transparent backgrounds supported
   - JPEG: Solid color backgrounds
   - GIF: Animated format with progress tracking

Pro Tips:
- Start with Grid Size 16-24 for balanced detail
- Use 3-5 colors for clean, iconic designs
- Diamond and Cross shapes create unique retro vibes
- Try different transparency modes for various backgrounds
- Settings sync instantly between Earth and Space tabs!

Happy pixelating! 🎨✨`;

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
      <p className="[text-shadow:#4dff4c_0px_2px_14px] relative shrink-0">🚀 Got It!</p>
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
  
  // Ref for auto-scrolling container
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Start typing after a quick pause
  useEffect(() => {
    const startDelay = setTimeout(() => {
      setHasStarted(true);
    }, 400); // Faster startup - reduced from 800ms

    return () => clearTimeout(startDelay);
  }, []);

  // Typewriter effect with faster timing
  useEffect(() => {
    if (!hasStarted || currentIndex >= FULL_TEXT.length) {
      if (currentIndex >= FULL_TEXT.length && !isTypingComplete) {
        setIsTypingComplete(true);
        // Hide cursor after typing completes
        setTimeout(() => setShowCursor(false), 400);
      }
      return;
    }

    const currentChar = FULL_TEXT[currentIndex];
    let delay = 35; // Faster base typing speed - reduced from 70ms

    // Add human-like random variation (±10ms)
    delay += Math.random() * 20 - 10;

    // Faster pauses for punctuation
    if (currentChar === '.' || currentChar === '!' || currentChar === '?') {
      delay += 200; // Reduced from 400ms
    } else if (currentChar === ',') {
      delay += 100; // Reduced from 200ms
    } else if (currentChar === '\n') {
      delay += 300; // Reduced from 600ms
    } else if (currentChar === ' ' && FULL_TEXT[currentIndex - 1] === '\n') {
      delay += 150; // Reduced from 300ms
    }

    const timeout = setTimeout(() => {
      setDisplayText(FULL_TEXT.slice(0, currentIndex + 1));
      setCurrentIndex(currentIndex + 1);
    }, delay);

    return () => clearTimeout(timeout);
  }, [currentIndex, hasStarted, isTypingComplete]);

  // Auto-scroll to bottom as text appears during typewriter effect
  useEffect(() => {
    if (scrollContainerRef.current && !isTypingComplete) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [displayText, isTypingComplete]);

  // Cursor blink effect - faster cosmic feel
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 265); // 2x faster cursor blink speed (was 530ms)

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      ref={scrollContainerRef}
      className="h-[550px] relative shrink-0 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-[#53bf5a] scrollbar-track-[#192123]" 
      data-name="div" 
      style={{
        scrollBehavior: 'smooth',
        scrollbarWidth: 'thin',
        scrollbarColor: '#53bf5a #192123'
      }}
    >
      {/* Background with noise texture using SVG filter */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        <defs>
          {/* Noise filter */}
          <filter id="noiseFilterHowTo" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence baseFrequency="1 1" numOctaves="3" result="noise" seed="8612" stitchTiles="stitch" type="fractalNoise" />
            <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
            <feComponentTransfer in="alphaNoise" result="coloredNoise1">
              <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
            </feComponentTransfer>
          </filter>
          
          {/* Linear gradient for border stroke */}
          <linearGradient id="borderGradientHowTo" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4DFF4C" />
            <stop offset="100%" stopColor="#213E20" />
          </linearGradient>
        </defs>
        
        {/* Background rectangle with noise */}
        <rect x="0" y="0" width="100%" height="100%" fill="#192123" filter="url(#noiseFilterHowTo)" />
        
        {/* Border with gradient stroke */}
        <rect 
          x="0.5" 
          y="0.5" 
          width="calc(100% - 1px)" 
          height="calc(100% - 1px)" 
          fill="none" 
          stroke="url(#borderGradientHowTo)" 
          strokeWidth="1"
        />
      </svg>

      {/* Content - removed fixed height constraint */}
      <div className="flex flex-col items-center w-full relative z-10 min-h-full">
        <div className="box-border content-stretch flex flex-col gap-[40px] items-center p-[32px] relative w-full">
          <div className="font-['Orbit:Regular',_sans-serif] leading-[18px] w-full not-italic relative text-[14px] text-white whitespace-pre-wrap">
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

function Modal({ onClose }: { onClose: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[26px] items-center w-full max-w-[600px] px-[20px]" data-name="modal">
      <Div onClick={onClose} />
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

export default function HowToUsePage({ onClose, isEntering = true }: HowToUsePageProps) {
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 🚀 Backdrop with dramatic warp animation */}
      <Overlay isEntering={isEntering} />
      
      {/* 🌌 Centered modal content with teleport effect + particle burst */}
      <div className={`absolute inset-0 flex items-center justify-center ${
        isEntering ? 'warp-content-enter warp-particle-burst' : 'warp-content-exit'
      }`}>
        <Modal onClose={onClose} />
      </div>
    </div>
  );
}