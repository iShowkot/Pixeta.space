import React, { useState, useRef, useEffect } from 'react';
import { ColorPicker } from './ColorPicker';
import svgPaths from "../../imports/svg-o0r8t37xls";
import { playHoverSound, playClickSound } from '../../utils/sounds';

// Add animation styles for smooth swatch transitions
const swatchAnimationStyles = `
  @keyframes swatchAppear {
    0% {
      opacity: 0;
      transform: scale(0.8) translateY(-10px);
    }
    100% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
  }
  
  @keyframes swatchDisappear {
    0% {
      opacity: 1;
      transform: scale(1) translateY(0);
    }
    100% {
      opacity: 0;
      transform: scale(0.8) translateY(10px);
    }
  }
`;

// Inject styles once
if (typeof document !== 'undefined' && !document.getElementById('swatch-animations')) {
  const style = document.createElement('style');
  style.id = 'swatch-animations';
  style.textContent = swatchAnimationStyles;
  document.head.appendChild(style);
}

interface ColorHolderProps {
  capacity: 1 | 2 | 3 | 4;
  colors: (string | null)[];
  onColorChange: (index: number, color: string | null) => void;
  onClear?: (index: number) => void;
  activeTab?: 'earth' | 'space';
}

/**
 * ColorHolder Component
 * 
 * EXACT FIGMA REPLICATION with FULL COLOR PICKER INTEGRATION
 * Container that holds 1-4 color swatches with precise border radius system.
 * Each swatch behaves exactly like ColorSwatchWithPicker - full interaction capability.
 */
export function ColorHolder({ 
  capacity, 
  colors, 
  onColorChange, 
  onClear,
  activeTab = 'earth'
}: ColorHolderProps) {
  
  const [activePickerIndex, setActivePickerIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  
  // BOTH tabs now use capacity prop from unified config's colorCount
  // This ensures Earth tab shows only the number of colors specified by colorCount
  const dynamicCapacity = capacity;
  
  // Ensure colors array matches dynamic capacity (only take first N colors based on capacity)
  const normalizedColors = Array.from({ length: dynamicCapacity }, (_, i) => colors[i] || null);
  
  // Calculate border radius based on position and dynamic capacity - EXACT FIGMA MAPPING
  const getBorderRadius = (index: number) => {
    if (dynamicCapacity === 1) {
      // Single swatch: fully rounded (pill shape)
      return 'rounded-[99px]';
    }
    
    if (index === 0) {
      // First swatch: round top, square bottom
      return 'rounded-bl-[4px] rounded-br-[4px] rounded-tl-[99px] rounded-tr-[99px]';
    } else if (index === dynamicCapacity - 1) {
      // Last swatch: square top, round bottom  
      return 'rounded-bl-[99px] rounded-br-[99px] rounded-tl-[4px] rounded-tr-[4px]';
    } else {
      // Middle swatch: all square
      return 'rounded-[4px]';
    }
  };

  // Handle swatch click to open color picker
  const handleSwatchClick = (index: number) => {
    playClickSound();
    setActivePickerIndex(index);
  };

  // Handle color change from picker
  const handleColorChange = (color: string) => {
    if (activePickerIndex !== null) {
      onColorChange(activePickerIndex, color);
    }
  };

  // Handle clear color
  const handleClear = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    playClickSound();
    if (onClear) {
      onClear(index);
    }
  };

  // Handle click outside to close picker
  useEffect(() => {
    if (activePickerIndex === null) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        holderRef.current &&
        !pickerRef.current.contains(event.target as Node) &&
        !holderRef.current.contains(event.target as Node)
      ) {
        setActivePickerIndex(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activePickerIndex]);

  return (
    <>
      {/* EXACT FIGMA STRUCTURE - ColorHolder-24-2448.tsx */}
      <div 
        ref={holderRef}
        className="bg-[#4d4d56] relative rounded-[6px] size-full" 
        data-name="color-holder"
      >
        <div className="flex flex-col items-center justify-center relative size-full">
          <div className="box-border content-stretch flex flex-col gap-px items-center justify-center p-[12px] relative size-full transition-all duration-300 ease-out">
            {normalizedColors.map((color, index) => {
              const borderRadius = getBorderRadius(index);
              const isHovered = hoveredIndex === index;
              const isEmpty = !color;
              
              return (
                <div
                  key={`${activeTab}-${dynamicCapacity}-${index}`}
                  className={`basis-0 grow min-h-px min-w-px relative shrink-0 w-full ${borderRadius} cursor-pointer transition-all duration-300 ease-out transform-gpu overflow-hidden`}
                  data-name="swatch"
                  style={isEmpty ? {
                    background: `
                      linear-gradient(45deg, #CCCCCC 25%, #FFFFFF 25%, #FFFFFF 75%, #CCCCCC 75%, #CCCCCC),
                      linear-gradient(45deg, #CCCCCC 25%, #FFFFFF 25%, #FFFFFF 75%, #CCCCCC 75%, #CCCCCC)
                    `,
                    backgroundSize: '16px 16px',
                    backgroundPosition: '0 0, 8px 8px',
                    animation: `swatchAppear 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.05}s both`
                  } : { 
                    backgroundColor: color,
                    animation: `swatchAppear 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.05}s both`
                  }}
                  onClick={() => handleSwatchClick(index)}
                  onMouseEnter={() => {
                    playHoverSound();
                    setHoveredIndex(index);
                  }}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  {/* Clear icon - only visible on hover */}
                  {isHovered && !isEmpty && onClear && (
                    <div 
                      className="absolute left-1/2 top-2 size-4 translate-x-[-50%] cursor-pointer z-20"
                      onClick={(e) => handleClear(index, e)}
                      data-name="clear-icon"
                    >
                      <div className="relative size-4 overflow-clip rounded-[8px]">
                        {/* Icon container with centered SVG */}
                        <div className="absolute left-1/2 top-1/2 size-[18px] translate-x-[-50%] translate-y-[-50%]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                            <g>
                              <circle cx="9" cy="9" fill="white" r="7" />
                              <path d={svgPaths.p8088580} fill="#D40004" />
                            </g>
                          </svg>
                        </div>
                        {/* Border for icon container */}
                        <div 
                          aria-hidden="true" 
                          className="absolute inset-0 pointer-events-none rounded-[8px] border border-black border-solid" 
                        />
                      </div>
                    </div>
                  )}
                  
                  {/* EXACT Figma border overlay - matches imported code structure */}
                  <div 
                    aria-hidden="true" 
                    className={`absolute border-2 border-solid inset-0 pointer-events-none ${borderRadius} transition-colors duration-200 ${
                      isHovered ? 'border-[#53bf5a]' : 'border-[#222328]'
                    }`} 
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Color Picker - positioned as portal to avoid overflow issues */}
      {activePickerIndex !== null && (
        <div
          ref={pickerRef}
          className="fixed left-0 top-0 z-[1001]"
          style={{
            // Position relative to the holder element
            transform: holderRef.current ? 
              `translate(${holderRef.current.getBoundingClientRect().left}px, ${holderRef.current.getBoundingClientRect().bottom + 8}px)` : 
              'translate(0, 0)'
          }}
        >
          <ColorPicker
            value={normalizedColors[activePickerIndex] || '#ff00ee'}
            onChange={handleColorChange}
            isOpen={true}
            onClose={() => setActivePickerIndex(null)}
          />
        </div>
      )}
    </>
  );
}

/**
 * Example Usage:
 * 
 * ```tsx
 * const [colors, setColors] = useState<(string | null)[]>(['#ff00ee', '#46a14c', null, null]);
 * 
 * const handleColorChange = (index: number, color: string | null) => {
 *   const newColors = [...colors];
 *   newColors[index] = color;
 *   setColors(newColors);
 * };
 * 
 * const handleClear = (index: number) => {
 *   const newColors = [...colors];
 *   newColors[index] = null;
 *   setColors(newColors);
 * };
 * 
 * <ColorHolder
 *   capacity={4}
 *   colors={colors}
 *   onColorChange={handleColorChange}
 *   onClear={handleClear}
 * />
 * ```
 */