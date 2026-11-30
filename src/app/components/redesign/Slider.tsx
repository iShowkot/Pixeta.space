import React, { useRef, useState } from 'react';
import { playHoverSound, playClickSound } from '../../utils/sounds';

export interface SliderProps {
  /** Current value */
  value: number;
  /** Minimum value */
  min: number;
  /** Maximum value */
  max: number;
  /** Step increment */
  step?: number;
  /** Label text */
  label?: string;
  /** Value formatter function */
  valueFormatter?: (value: number) => string;
  /** Callback when value changes */
  onValueChange: (value: number) => void;
  /** Whether the slider is disabled */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Slider Component - Minimal draggable implementation
 */
export function Slider({
  value,
  min,
  max,
  step = 1,
  label = "Grid Size",
  valueFormatter = (val) => `${val}x${val}`,
  onValueChange,
  disabled = false,
  className = ""
}: SliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Calculate the number of segments (exactly as in Figma - 50 segments)
  const totalSegments = 50;
  
  // Calculate position percentage (0-100)
  const percentage = ((value - min) / (max - min)) * 100;
  
  // Calculate which segments should be active
  const activeSegments = Math.round((percentage / 100) * totalSegments);

  // Calculate handle position - constrain between 3% and 97% to ensure handle never overflows
  const handlePosition = `${3 + (percentage * 94) / 100}%`;

  // Generate track segments with EXACT Figma colors
  const generateTrackSegments = () => {
    const segments = [];
    
    for (let i = 0; i < totalSegments; i++) {
      let bgColor = '#2b363c'; // Inactive color (exact from Figma)
      
      if (i < activeSegments) {
        // Active segments - gradient from bright green to darker green
        const segmentProgress = i / (totalSegments - 1); // 0 to 1
        
        // Create gradient from bright green (#57DC5C) to darker green (#306932)
        const r1 = 0x57, g1 = 0xDC, b1 = 0x5C; // Bright green
        const r2 = 0x30, g2 = 0x69, b2 = 0x32; // Dark green
        
        const r = Math.round(r1 + (r2 - r1) * segmentProgress);
        const g = Math.round(g1 + (g2 - g1) * segmentProgress);
        const b = Math.round(b1 + (b2 - b1) * segmentProgress);
        
        bgColor = `rgb(${r}, ${g}, ${b})`;
      }
      
      segments.push(
        <div
          key={i}
          className="basis-0 grow h-full min-h-px min-w-px rounded-[99px] shrink-0 transition-colors duration-300 ease-out"
          style={{ backgroundColor: bgColor }}
          data-name="track-step-active"
        />
      );
    }
    
    return segments;
  };

  const updateValue = (clientX: number) => {
    if (!trackRef.current || disabled) return;

    const rect = trackRef.current.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const rawValue = min + position * (max - min);
    const steppedValue = Math.round(rawValue / step) * step;
    const clampedValue = Math.max(min, Math.min(max, steppedValue));
    
    if (clampedValue !== value) {
      onValueChange(clampedValue);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (disabled) return;
    
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    playClickSound();
    updateValue(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || disabled) return;
    
    e.preventDefault();
    updateValue(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    
    e.preventDefault();
    e.currentTarget.releasePointerCapture(e.pointerId);
    setIsDragging(false);
  };

  return (
    <div 
      className={`flex flex-col gap-[8px] ${className}`}
      data-name="slider-container"
    >
      {/* Track container with exact Figma dimensions */}
      <div 
        ref={trackRef}
        className="bg-[#012a26] box-border flex flex-row gap-[3px] h-[32px] items-center p-[4px] relative rounded-[6px] w-[264px] cursor-pointer select-none touch-none"
        data-name="tracks"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={playHoverSound}
        style={{
          pointerEvents: disabled ? 'none' : 'auto',
          opacity: disabled ? 0.5 : 1
        }}
      >
        {/* Track segments */}
        {generateTrackSegments()}
        
        {/* Handle positioned absolutely */}
        <div 
          className="absolute h-[32px] flex items-center justify-center pointer-events-none"
          style={{ 
            left: handlePosition,
            transform: 'translateX(-50%)',
            top: 0
          }}
          data-name="handle-container"
        >
          <div 
            className="bg-[#53d553] h-[24px] rounded-[99px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-[4px]" 
            data-name="slider-handle" 
          />
        </div>
      </div>
    </div>
  );
}
