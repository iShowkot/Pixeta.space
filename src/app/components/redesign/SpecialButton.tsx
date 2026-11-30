import React, { useState, useEffect, useRef } from 'react';

// Import SVG paths for all 4 states
import svgPathsIdle from '../../imports/svg-ly539d13pe';
import svgPathsHover from '../../imports/svg-nygqit084q';
import svgPathsFeedback from '../../imports/svg-l5cun6j1wr';
import svgPathsClicked from '../../imports/svg-uzq03jix5m';

type SpecialButtonState = 'idle' | 'hover' | 'clicked&feedback' | 'clicked';

interface SpecialButtonProps {
  onSurprise?: () => void;
  onRestore?: () => void;
}

export default function SpecialButton({ onSurprise, onRestore }: SpecialButtonProps) {
  const [state, setState] = useState<SpecialButtonState>('idle');
  const [showRestore, setShowRestore] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>();

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleSurpriseClick = () => {
    // Trigger feedback state
    setState('clicked&feedback');
    
    // Call onSurprise callback
    onSurprise?.();
    
    // Auto-transition to clicked state after 700ms
    timeoutRef.current = setTimeout(() => {
      setState('clicked');
      setShowRestore(true);
    }, 700);
  };

  const handleRestoreClick = () => {
    // Reset to idle and hide restore button
    setState('idle');
    setShowRestore(false);
    setIsHovering(false);
    
    // Call onRestore callback
    onRestore?.();
  };

  const handleMouseEnter = () => {
    if (state === 'idle' || state === 'clicked') {
      setIsHovering(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  // Determine current visual state for surprise button
  const getSurpriseButtonState = () => {
    if (state === 'clicked&feedback') return 'feedback';
    if (isHovering && (state === 'idle' || state === 'clicked')) return 'hover';
    if (state === 'clicked') return 'clicked';
    return 'idle';
  };

  const visualState = getSurpriseButtonState();

  // Get text based on state
  const getText = () => {
    switch (state) {
      case 'clicked&feedback':
        return 'You are beautiful!';
      case 'clicked':
        return 'Surprise again!';
      default:
        return 'Surprise me!';
    }
  };

  // Get colors based on visual state
  const getColors = () => {
    switch (visualState) {
      case 'feedback':
        return {
          iconColor: 'white',
          textColor: 'text-white',
          background: 'bg-[#53bf5a]',
          shadow: 'shadow-[0px_4px_74px_0px_rgba(83,191,90,0.4)]'
        };
      case 'hover':
        return {
          iconColor: '#53BF5A',
          textColor: 'text-[#53bf5a]',
          background: 'bg-[#4d4d56]',
          shadow: ''
        };
      default:
        return {
          iconColor: '#FF00EE',
          textColor: 'text-[#ff00ee]',
          background: 'bg-[#4d4d56]',
          shadow: ''
        };
    }
  };

  // Get SVG paths based on visual state
  const getSvgPaths = () => {
    switch (visualState) {
      case 'feedback':
        return svgPathsFeedback;
      case 'hover':
        return svgPathsHover;
      default:
        return svgPathsIdle;
    }
  };

  const colors = getColors();
  const svgPaths = getSvgPaths();
  const text = getText();

  // Render magic wand icon
  const MagicWandIcon = () => {
    const iconPath = svgPaths.pa02e2b0 || svgPaths.pebc1b00; // Handle different path names
    
    if (visualState === 'feedback') {
      // Render with complex filter for feedback state
      return (
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
          <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
              <defs>
                <filter id="filter0_d_24_519" x="-2" y="0" width="24" height="24" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                  <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                  <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                  <feOffset dy="2"/>
                  <feGaussianBlur stdDeviation="1"/>
                  <feComposite in2="hardAlpha" operator="out"/>
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                  <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_24_519"/>
                  <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_24_519" result="shape"/>
                </filter>
              </defs>
              <g id="Frame">
                <path 
                  d={iconPath} 
                  fill={colors.iconColor}
                  filter="url(#filter0_d_24_519)"
                />
              </g>
            </svg>
          </div>
        </div>
      );
    }

    // Regular icon rendering for other states
    return (
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
        <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Frame">
              <path d={iconPath} fill={colors.iconColor} />
            </g>
          </svg>
        </div>
      </div>
    );
  };

  // Render restore button icon
  const RestoreIcon = () => (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g id="Frame">
            <path d={svgPathsClicked.p23310580} fill="#CDD0D5" />
          </g>
        </svg>
      </div>
    </div>
  );

  return (
    <div className="content-stretch flex gap-[4px] items-start relative size-full" data-name="special-button">
      {/* Main Surprise Button */}
      <button
        className={`basis-0 grow h-[32px] min-h-px min-w-px relative rounded-[6px] shrink-0 transition-all duration-200 ${colors.background} ${colors.shadow}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleSurpriseClick}
        disabled={state === 'clicked&feedback'}
        data-name="surprise-button"
      >
        <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
          <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[11px] relative w-full">
            <MagicWandIcon />
            <div className={`font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 ${colors.textColor} text-[12px] text-nowrap`}>
              <p className="leading-[18px] whitespace-pre">{text}</p>
            </div>
          </div>
        </div>
      </button>

      {/* Restore Button */}
      {showRestore && (
        <button
          className="bg-[#4d4d56] relative rounded-[6px] shrink-0 size-[32px] transition-all duration-200 hover:bg-figma-accent"
          onClick={handleRestoreClick}
          data-name="restore-button"
        >
          <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
            <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[24px] py-[11px] relative size-[32px]">
              <RestoreIcon />
            </div>
          </div>
        </button>
      )}
    </div>
  );
}