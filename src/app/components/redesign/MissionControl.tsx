import React, { useState, useCallback, useEffect, useRef } from 'react';
import svgPaths from "../../imports/svg-1t3aos9nvm";
import { PixelationConfig } from '../../utils/pixelation';
import SpaceControl from './SpaceControl';
import Select from './Select';
import { ColorHolder } from './ColorHolder';
import { playHoverSound, playClickSound } from '../../utils/sounds';

// Presets data - 4 distinct aesthetic types with optimized combinations
const EARTH_PRESETS = {
  gameboy: {
    gridSize: 16, // Slightly coarser for authentic retro feel
    pixelShape: 'square' as const,
    transparencyMode: 'replace' as const, // Solid retro aesthetic - replace transparent with background
    backgroundColor: '#0F380F', // Darkest Game Boy green for solid background
    colorPalette: ['#9BBC0F', '#8BAC0F', '#306230', '#0F380F'], // Classic Game Boy palette
    pathQuality: 'minimal' as const,
    ambientAnimation: 'static' as const,
    colorCount: 4
  },
  monotone: {
    gridSize: 14, // Standardized for optimal icon preservation
    pixelShape: 'square' as const,
    transparencyMode: 'preserve' as const,
    colorPalette: ['#000000', '#FFFFFF'], // Pure black & white - UNCHANGED
    pathQuality: 'balanced' as const,
    ambientAnimation: 'static' as const,
    colorCount: 2,
    // Ensure preset always applies fresh - no cached properties
  },
  electric: {
    gridSize: 12, // Finer detail for crisp cyberpunk look
    pixelShape: 'circle' as const, // Smooth neon glow effect
    transparencyMode: 'preserve' as const, // Keep transparency for neon overlay effects
    colorPalette: ['#00F0FF', '#FF006E', '#8338EC', '#FFBE0B'], // Cyberpunk neon harmony
    pathQuality: 'high_fidelity' as const,
    ambientAnimation: 'electric_flicker' as const,
    colorCount: 4
  },
  alien: {
    gridSize: 14, // Balanced detail
    pixelShape: 'hexagon' as const, // Alien/organic geometric feel
    transparencyMode: 'replace' as const, // Bright alien laboratory aesthetic - replace transparent with bright bg
    backgroundColor: '#E0F7FF', // Bright alien laboratory white-blue
    colorPalette: ['#39FF14', '#B026FF', '#00D9FF', '#FF6B35'], // Sci-fi alien harmony
    pathQuality: 'balanced' as const,
    ambientAnimation: 'cosmic_drift' as const,
    colorCount: 4
  }
};

function Earth({ isActive, onClick }: { isActive: boolean; onClick: () => void }) {
  return (
    <div 
      className={`basis-0 grow h-[32px] min-h-px min-w-px relative rounded-bl-[99px] rounded-br-[4px] rounded-tl-[99px] rounded-tr-[4px] shrink-0 cursor-pointer transition-all duration-150 ease-out ${
        isActive ? 'bg-[#53bf5a] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)]' : 'bg-[#4d4d56] hover:bg-[#5a5a62]'
      }`}
      data-name="earth"
      onClick={() => {
        playClickSound();
        onClick();
      }}
      onMouseEnter={playHoverSound}
    >
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
            <p className={`leading-[18px] whitespace-pre ${isActive ? 'text-[#192123]' : 'text-[#cdd0d5] group-hover:text-[#53bf5a]'}`}>
              ..]EARTH[..
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Space({ isActive, onClick }: { isActive: boolean; onClick: () => void }) {
  return (
    <div 
      className={`basis-0 grow h-[32px] min-h-px min-w-px relative rounded-bl-[4px] rounded-br-[99px] rounded-tl-[4px] rounded-tr-[99px] shrink-0 cursor-pointer transition-all duration-150 ease-out ${
        isActive ? 'bg-[#53bf5a] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)]' : 'bg-[#4d4d56] hover:bg-[#5a5a62]'
      }`}
      data-name="space"
      onClick={() => {
        playClickSound();
        onClick();
      }}
      onMouseEnter={playHoverSound}
    >
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
            <p className={`leading-[18px] whitespace-pre ${isActive ? 'text-[#192123]' : 'text-[#cdd0d5] group-hover:text-[#53bf5a]'}`}>
              ..]SPACE[..
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tab({ activeTab, onTabChange }: { activeTab: 'earth' | 'space'; onTabChange: (tab: 'earth' | 'space') => void }) {
  return (
    <div className="content-stretch flex gap-[4px] items-start justify-center relative shrink-0 w-[220px]" data-name="tab">
      <Earth isActive={activeTab === 'earth'} onClick={() => onTabChange('earth')} />
      <Space isActive={activeTab === 'space'} onClick={() => onTabChange('space')} />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.pa02e2b0} fill="var(--fill-0, #FF00EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame2 />
    </div>
  );
}

function Idle({ onSurprise }: { onSurprise: () => void }) {
  return (
    <div 
      className="basis-0 bg-[#4d4d56] grow h-[32px] min-h-px min-w-px relative rounded-[6px] shrink-0 cursor-pointer hover:bg-[#5a5a62] transition-colors duration-150 ease-out group"
      data-name="idle"
      onClick={() => {
        playClickSound();
        onSurprise();
      }}
      onMouseEnter={playHoverSound}
    >
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[11px] relative w-full">
          <Icons2 />
          <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#ff00ee] text-[12px] text-nowrap group-hover:text-[#ff55ff] transition-colors duration-150 ease-out">
            <p className="leading-[18px] whitespace-pre">Surprise me!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpecialButton({ onSurprise }: { onSurprise: () => void }) {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="special-button">
      <Idle onSurprise={onSurprise} />
    </div>
  );
}

function Frame3({ isActive }: { isActive?: boolean }) {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_24_1171)" id="Frame">
          <path d={svgPaths.p1c91de00} fill={isActive ? '#192123' : 'var(--fill-0, #CDD0D5)'} id="Vector" className={`transition-colors duration-150 ease-out ${!isActive ? 'group-hover:!fill-[#53bf5a]' : ''}`} />
        </g>
        <defs>
          <clipPath id="clip0_24_1171">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icons3({ isActive }: { isActive?: boolean }) {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame3 isActive={isActive} />
    </div>
  );
}

function Button({ children, onClick, isActive }: { children: string; onClick: () => void; isActive?: boolean }) {
  return (
    <div 
      className={`box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px] cursor-pointer transition-all duration-150 ease-out group ${
        isActive ? 'bg-[#53bf5a]' : 'bg-[#4d4d56] hover:bg-[#5a5a62]'
      }`}
      data-name="button"
      onClick={onClick}
    >
      <Icons3 isActive={isActive} />
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
        <p className={`leading-[18px] whitespace-pre transition-colors duration-150 ease-out ${
          isActive ? 'text-[#192123]' : 'text-[#cdd0d5] group-hover:text-[#53bf5a]'
        }`}>
          {children}
        </p>
      </div>
    </div>
  );
}

function Frame4({ isActive }: { isActive?: boolean }) {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p4550200} fill={isActive ? '#192123' : 'var(--fill-0, #CDD0D5)'} id="Vector" className={`transition-colors duration-150 ease-out ${!isActive ? 'group-hover:!fill-[#53bf5a]' : ''}`} />
        </g>
      </svg>
    </div>
  );
}

function Icons4({ isActive }: { isActive?: boolean }) {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame4 isActive={isActive} />
    </div>
  );
}

function Button1({ children, onClick, isActive }: { children: string; onClick: () => void; isActive?: boolean }) {
  return (
    <div 
      className={`box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px] cursor-pointer transition-all duration-150 ease-out group ${
        isActive ? 'bg-[#53bf5a]' : 'bg-[#4d4d56] hover:bg-[#5a5a62]'
      }`}
      data-name="button"
      onClick={onClick}
    >
      <Icons4 isActive={isActive} />
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
        <p className={`leading-[18px] whitespace-pre transition-colors duration-150 ease-out ${
          isActive ? 'text-[#192123]' : 'text-[#cdd0d5] group-hover:text-[#53bf5a]'
        }`}>
          {children}
        </p>
      </div>
    </div>
  );
}

function Frame5({ isActive }: { isActive?: boolean }) {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.pfcb06f2} fill={isActive ? '#192123' : 'var(--fill-0, #CDD0D5)'} id="Vector" className={`transition-colors duration-150 ease-out ${!isActive ? 'group-hover:!fill-[#53bf5a]' : ''}`} />
        </g>
      </svg>
    </div>
  );
}

function Icons5({ isActive }: { isActive?: boolean }) {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame5 isActive={isActive} />
    </div>
  );
}

function Button2({ children, onClick, isActive }: { children: string; onClick: () => void; isActive?: boolean }) {
  return (
    <div 
      className={`box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px] cursor-pointer transition-all duration-150 ease-out group ${
        isActive ? 'bg-[#53bf5a]' : 'bg-[#4d4d56] hover:bg-[#5a5a62]'
      }`}
      data-name="button"
      onClick={() => {
        playClickSound();
        onClick();
      }}
      onMouseEnter={playHoverSound}
    >
      <Icons5 isActive={isActive} />
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
        <p className={`leading-[18px] whitespace-pre transition-colors duration-150 ease-out ${
          isActive ? 'text-[#192123]' : 'text-[#cdd0d5] group-hover:text-[#53bf5a]'
        }`}>
          {children}
        </p>
      </div>
    </div>
  );
}

function Frame6({ isActive }: { isActive?: boolean }) {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p52b0f80} fill={isActive ? '#192123' : 'var(--fill-0, #CDD0D5)'} id="Vector" className={`transition-colors duration-150 ease-out ${!isActive ? 'group-hover:!fill-[#53bf5a]' : ''}`} />
        </g>
      </svg>
    </div>
  );
}

function Icons6({ isActive }: { isActive?: boolean }) {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame6 isActive={isActive} />
    </div>
  );
}

function Button3({ children, onClick, isActive }: { children: string; onClick: () => void; isActive?: boolean }) {
  return (
    <div 
      className={`box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px] cursor-pointer transition-all duration-150 ease-out group ${
        isActive ? 'bg-[#53bf5a]' : 'bg-[#4d4d56] hover:bg-[#5a5a62]'
      }`}
      data-name="button"
      onClick={onClick}
    >
      <Icons6 isActive={isActive} />
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
        <p className={`leading-[18px] whitespace-pre transition-colors duration-150 ease-out ${
          isActive ? 'text-[#192123]' : 'text-[#cdd0d5] group-hover:text-[#53bf5a]'
        }`}>
          {children}
        </p>
      </div>
    </div>
  );
}

function Presets({ selectedPreset, onPresetSelect }: { 
  selectedPreset: string | null; 
  onPresetSelect: (preset: string) => void; 
}) {
  return (
    <div className="content-start flex flex-wrap gap-[4px] items-start relative shrink-0 w-[278px]" data-name="presets">
      <Button onClick={() => onPresetSelect('gameboy')} isActive={selectedPreset === 'gameboy'}>
        Gameboy
      </Button>
      <Button1 onClick={() => onPresetSelect('monotone')} isActive={selectedPreset === 'monotone'}>
        Monotone
      </Button1>
      <Button2 onClick={() => onPresetSelect('electric')} isActive={selectedPreset === 'electric'}>
        Electric
      </Button2>
      <Button3 onClick={() => onPresetSelect('alien')} isActive={selectedPreset === 'alien'}>
        Alien
      </Button3>
    </div>
  );
}

function Value({ gridSize }: { gridSize: number }) {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="value">
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#53bf5a] text-[12px] text-nowrap">
        <p className="leading-[18px] whitespace-pre">{gridSize}x{gridSize}</p>
      </div>
    </div>
  );
}

function Label({ gridSize }: { gridSize: number }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="label">
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap">
        <p className="leading-[18px] whitespace-pre">Grid Size</p>
      </div>
      <Value gridSize={gridSize} />
    </div>
  );
}



function FigmaSlider({ gridSize, onGridSizeChange }: { 
  gridSize: number; 
  onGridSizeChange: (size: number) => void; 
}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Calculate values based on gridSize (8-160 range for better photo detail)
  const minSize = 8;
  const maxSize = 160;
  const totalSteps = 47; // Total track segments as per Figma design
  
  // Calculate position percentage (0-100)
  const percentage = ((gridSize - minSize) / (maxSize - minSize)) * 100;
  
  // Calculate which segments should be active
  const activeSteps = Math.round((percentage / 100) * totalSteps);
  
  // Calculate handle position - constrain to prevent overflow
  const handlePosition = `${3 + (percentage * 94) / 100}%`;

  const updateValue = (clientX: number) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const position = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const newSize = Math.round(minSize + position * (maxSize - minSize));
    const clampedSize = Math.max(minSize, Math.min(maxSize, newSize));
    
    if (clampedSize !== gridSize) {
      onGridSizeChange(clampedSize);
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    playClickSound();
    updateValue(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    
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
      ref={sliderRef}
      className="bg-[#012a26] relative rounded-[6px] size-full cursor-pointer select-none touch-none" 
      data-name="tracks"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={playHoverSound}
    >
      <div aria-hidden="true" className="absolute border border-[#55db54] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[2px] items-center p-[4px] relative size-full">
          {Array.from({ length: totalSteps }, (_, i) => {
            // Determine segment color based on position with gradient
            let bgColor;
            if (i < activeSteps) {
              // Active segments - gradient from bright green to darker green
              const segmentProgress = i / (totalSteps - 1); // 0 to 1
              
              // Create gradient from bright green (#57DC5C) to darker green (#306932)
              const r1 = 0x57, g1 = 0xDC, b1 = 0x5C; // Bright green
              const r2 = 0x30, g2 = 0x69, b2 = 0x32; // Dark green
              
              const r = Math.round(r1 + (r2 - r1) * segmentProgress);
              const g = Math.round(g1 + (g2 - g1) * segmentProgress);
              const b = Math.round(b1 + (b2 - b1) * segmentProgress);
              
              bgColor = `rgb(${r}, ${g}, ${b})`;
            } else {
              // Inactive segments
              bgColor = '#2b363c';
            }
            
            return (
              <div 
                key={i}
                className="basis-0 grow h-full min-h-px min-w-px rounded-[99px] shrink-0 transition-colors duration-200 ease-out"
                style={{ backgroundColor: bgColor }}
                data-name="track-step" 
              />
            );
          })}
          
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
    </div>
  );
}

function Slider1({ gridSize, onGridSizeChange }: { 
  gridSize: number; 
  onGridSizeChange: (size: number) => void; 
}) {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="slider">
      <Label gridSize={gridSize} />
      <div className="h-[32px] w-full">
        <FigmaSlider gridSize={gridSize} onGridSizeChange={onGridSizeChange} />
      </div>
    </div>
  );
}

function SizeController({ gridSize, onGridSizeChange }: { 
  gridSize: number; 
  onGridSizeChange: (size: number) => void; 
}) {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex flex-col gap-[24px] h-[80px] items-start justify-center p-[12px] relative rounded-[6px] shrink-0 w-[278px]" data-name="size-controller">
      <Slider1 gridSize={gridSize} onGridSizeChange={onGridSizeChange} />
    </div>
  );
}

function ActionBox({ 
  gridSize, 
  selectedPreset, 
  onSurprise, 
  onPresetSelect, 
  onGridSizeChange 
}: {
  gridSize: number;
  selectedPreset: string | null;
  onSurprise: () => void;
  onPresetSelect: (preset: string) => void;
  onGridSizeChange: (size: number) => void;
}) {
  return (
    <div className="content-start flex flex-wrap gap-[4px] items-start relative self-stretch shrink-0 w-[278px]" data-name="action-box">
      <SpecialButton onSurprise={onSurprise} />
      <Presets selectedPreset={selectedPreset} onPresetSelect={onPresetSelect} />
      <SizeController gridSize={gridSize} onGridSizeChange={onGridSizeChange} />
    </div>
  );
}

function Swatch() {
  return (
    <div className="basis-0 bg-[#ff00ee] grow min-h-px min-w-px relative rounded-[99px] shrink-0 w-full" data-name="swatch">
      <div aria-hidden="true" className="absolute border-2 border-[#222328] border-solid inset-0 pointer-events-none rounded-[99px]" />
    </div>
  );
}

function ColorHolderContainer({ 
  currentConfig, 
  onConfigChange,
  activeTab
}: { 
  currentConfig: PixelationConfig; 
  onConfigChange: (config: PixelationConfig) => void;
  activeTab: 'earth' | 'space';
}) {
  // Use colorCount from unified config - Space tab's colorCount controls Earth tab's capacity
  const capacity = currentConfig.colorCount || 4;
  
  return (
    <div className="box-border content-stretch h-[188px] relative rounded-[6px] shrink-0 w-[64px]" data-name="color-holder">
      <ColorHolder 
        capacity={capacity}
        colors={currentConfig.colorPalette}
        activeTab={activeTab}
        onColorChange={(index, color) => {
          if (color) {
            // Create new palette array with correct capacity based on colorCount
            const newPalette = [...currentConfig.colorPalette];
            newPalette[index] = color;
            
            // CRITICAL FIX: Trim palette to match colorCount to prevent extra colors from interfering
            const trimmedPalette = newPalette.slice(0, capacity);
            
            console.log(`🎨 Color changed at index ${index}:`, { 
              from: currentConfig.colorPalette[index], 
              to: color, 
              fullPalette: newPalette,
              trimmedPalette,
              capacity 
            });
            
            onConfigChange({
              ...currentConfig,
              colorPalette: trimmedPalette
            });
          }
        }}
        onClear={(index) => {
          const newPalette = [...currentConfig.colorPalette];
          newPalette[index] = null; // Set to null to show checkered empty state
          
          // CRITICAL FIX: Trim palette to match colorCount
          const trimmedPalette = newPalette.slice(0, capacity);
          
          console.log(`🗑️ Color cleared at index ${index}, trimmed to capacity ${capacity}`);
          
          onConfigChange({
            ...currentConfig,
            colorPalette: trimmedPalette
          });
        }}
      />
    </div>
  );
}

function ActinosContainer({ 
  gridSize, 
  selectedPreset, 
  onSurprise, 
  onPresetSelect, 
  onGridSizeChange,
  currentConfig,
  onConfigChange,
  activeTab
}: {
  gridSize: number;
  selectedPreset: string | null;
  onSurprise: () => void;
  onPresetSelect: (preset: string) => void;
  onGridSizeChange: (size: number) => void;
  currentConfig: PixelationConfig;
  onConfigChange: (config: PixelationConfig) => void;
  activeTab: 'earth' | 'space';
}) {
  return (
    <div className="bg-[#222328] relative rounded-[12px] shrink-0 w-full" data-name="actinos-container">
      <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[14px_34px_38.2px_0px_rgba(0,0,0,0.25)]" />
      <div className="flex flex-row justify-center relative size-full">
        <div className="box-border content-stretch flex gap-[4px] items-start justify-center p-[12px] relative w-full">
          <ActionBox 
            gridSize={gridSize}
            selectedPreset={selectedPreset}
            onSurprise={onSurprise}
            onPresetSelect={onPresetSelect}
            onGridSizeChange={onGridSizeChange}
          />
          <ColorHolderContainer 
            currentConfig={currentConfig}
            onConfigChange={onConfigChange}
            activeTab={activeTab}
          />
        </div>
      </div>
    </div>
  );
}

interface MissionControlProps {
  currentConfig: PixelationConfig;
  onConfigChange: (config: PixelationConfig) => void;
  onTabChange?: (tab: 'earth' | 'space') => void;
  activeTab?: 'earth' | 'space';
}

export default function MissionControl({ 
  currentConfig, 
  onConfigChange, 
  onTabChange, 
  activeTab: propActiveTab
}: MissionControlProps) {
  const [activeTab, setActiveTab] = useState<'earth' | 'space'>(propActiveTab || 'earth');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [gridSize, setGridSize] = useState(currentConfig.gridSize || 14);

  // UNIFIED CONFIG SYNC: Both tabs work with the same config
  useEffect(() => {
    console.log('🔄 MissionControl syncing with UNIFIED config:', {
      config: currentConfig,
      activeTab,
      syncsAcrossBothTabs: true
    });
    setGridSize(currentConfig.gridSize || 14);
    
    // Try to detect which preset matches the current config
    const matchingPreset = Object.entries(EARTH_PRESETS).find(([_, presetConfig]) => 
      JSON.stringify(presetConfig.colorPalette) === JSON.stringify(currentConfig.colorPalette) &&
      presetConfig.gridSize === currentConfig.gridSize
    );
    
    if (matchingPreset) {
      setSelectedPreset(matchingPreset[0]);
    } else {
      setSelectedPreset(null); // Custom config
    }
  }, [currentConfig, activeTab]);

  // MASSIVE RANDOMIZATION ENGINE - Thousands of unique configurations
  const generateRandomColor = (): string => {
    const colorTypes = [
      // Vibrant colors
      () => `hsl(${Math.floor(Math.random() * 360)}, ${60 + Math.floor(Math.random() * 40)}%, ${40 + Math.floor(Math.random() * 40)}%)`,
      // Neon colors 
      () => `hsl(${Math.floor(Math.random() * 360)}, 100%, ${70 + Math.floor(Math.random() * 20)}%)`,
      // Pastel colors
      () => `hsl(${Math.floor(Math.random() * 360)}, ${40 + Math.floor(Math.random() * 30)}%, ${70 + Math.floor(Math.random() * 20)}%)`,
      // Classic hex colors
      () => `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`,
      // Retro gaming colors (chance for classic palettes)
      () => {
        const retroColors = ['#FF0040', '#00FF41', '#0080FF', '#FF8000', '#8000FF', '#FFFF00', '#FF0080', '#80FF00'];
        return retroColors[Math.floor(Math.random() * retroColors.length)];
      }
    ];
    
    return colorTypes[Math.floor(Math.random() * colorTypes.length)]();
  };

  const handleSurprise = useCallback(() => {
    // COMPLETE RANDOMIZATION - Every parameter randomized for infinite variety!
    
    // Random grid size (8-160, biased towards sweet spots)
    const gridSizes = [8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80, 96, 112, 128, 144, 160];
    const randomGridSize = gridSizes[Math.floor(Math.random() * gridSizes.length)];
    
    // Random pixel shape
    const shapes: ('square' | 'circle' | 'star' | 'triangle' | 'hexagon')[] = ['square', 'circle', 'star', 'triangle', 'hexagon'];
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    
    // Random transparency mode (including the new user-friendly ones)
    const transparencyModes: ('preserve' | 'replace' | 'remove' | 'checkboard')[] = ['preserve', 'replace', 'remove', 'checkboard'];
    const randomTransparency = transparencyModes[Math.floor(Math.random() * transparencyModes.length)];
    
    // 🎨 COLOR COUNT - Random number of colors (1-4) - DETERMINES PALETTE SIZE
    let randomColorCount = 1 + Math.floor(Math.random() * 4); // 1, 2, 3, or 4
    
    // Check for special modes that override color count (before generating palette)
    const isMonochrome = Math.random() < 0.1;
    const isRainbow = !isMonochrome && Math.random() < 0.05;
    
    // Override color count for special modes
    if (isMonochrome || isRainbow) {
      randomColorCount = 4; // Force 4 colors for special modes
    }
    
    // Generate color palette - ONLY generate randomColorCount colors (not always 4!)
    let randomPalette: string[] = [];
    
    // 10% chance for monochrome magic (always uses 4 colors)
    if (isMonochrome) {
      const baseHue = Math.floor(Math.random() * 360);
      randomPalette = [
        `hsl(${baseHue}, 80%, 20%)`,
        `hsl(${baseHue}, 60%, 40%)`,
        `hsl(${baseHue}, 40%, 60%)`,
        `hsl(${baseHue}, 20%, 80%)`
      ];
    }
    // 5% chance for rainbow explosion (always uses 4 colors)
    else if (isRainbow) {
      randomPalette = [
        `hsl(0, 100%, 50%)`,    // Red
        `hsl(120, 100%, 50%)`,  // Green  
        `hsl(240, 100%, 50%)`,  // Blue
        `hsl(60, 100%, 50%)`    // Yellow
      ];
    }
    // Normal random palette - generate ONLY randomColorCount colors
    else {
      randomPalette = Array.from({ length: randomColorCount }, () => generateRandomColor());
    }
    
    // 🎬 SPACE TAB FEATURES - Random path quality
    const pathQualities: ('high_fidelity' | 'balanced' | 'minimal')[] = ['high_fidelity', 'balanced', 'minimal'];
    const randomPathQuality = pathQualities[Math.floor(Math.random() * pathQualities.length)];
    
    // 🎬 AMBIENT ANIMATION - 70% chance for animation! (Make surprises more exciting)
    const animations: ('static' | 'glitter_pixel' | 'pulse_breathe' | 'pixel_scanline' | 'electric_flicker' | 'cosmic_drift')[] = 
      ['static', 'glitter_pixel', 'pulse_breathe', 'pixel_scanline', 'electric_flicker', 'cosmic_drift'];
    // Weighted selection - higher chance for animated results
    const randomAnimation = Math.random() < 0.7 
      ? animations[1 + Math.floor(Math.random() * (animations.length - 1))] // 70% chance: pick from animated options
      : animations[0]; // 30% chance: static
    
    const randomConfig: PixelationConfig = {
      gridSize: randomGridSize,
      pixelShape: randomShape,
      transparencyMode: randomTransparency,
      colorPalette: randomPalette,
      // Space tab features included in unified config
      pathQuality: randomPathQuality,
      ambientAnimation: randomAnimation,
      colorCount: randomColorCount
    };
    
    console.log('🎲✨ SURPRISE! Completely random config generated:', {
      gridSize: randomGridSize,
      shape: randomShape,
      transparency: randomTransparency,
      palette: randomPalette,
      pathQuality: randomPathQuality,
      animation: randomAnimation,
      colorCount: randomColorCount,
      hasAnimation: randomAnimation !== 'static',
      uniqueId: Math.random().toString(36).substr(2, 9) // Unique ID for each generation
    });
    
    onConfigChange(randomConfig);
  }, [onConfigChange]);

  const handlePresetSelect = useCallback((preset: string) => {
    const presetConfig = EARTH_PRESETS[preset as keyof typeof EARTH_PRESETS];
    console.log('🎨 Preset selected:', preset, presetConfig);
    
    // Create fresh config object with palette trimmed to colorCount
    const freshConfig = {
      ...presetConfig,
      // Ensure palette matches colorCount (critical for Monotone preset)
      colorPalette: presetConfig.colorPalette.slice(0, presetConfig.colorCount || 4)
    };
    
    console.log('🎨 Fresh config applied:', freshConfig);
    onConfigChange(freshConfig); // Let useEffect handle local state sync
  }, [onConfigChange]);

  const handleGridSizeChange = useCallback((size: number) => {
    console.log('📐 Grid size changed:', size);
    onConfigChange({
      ...currentConfig,
      gridSize: size
    });
  }, [currentConfig, onConfigChange]);

  const handleTabChange = useCallback((tab: 'earth' | 'space') => {
    console.log('🌍🚀 Tab changed to:', tab);
    setActiveTab(tab);
    onTabChange?.(tab);
  }, [onTabChange]);

  // Sync with prop changes
  useEffect(() => {
    if (propActiveTab && propActiveTab !== activeTab) {
      console.log('📋 Syncing activeTab with prop:', propActiveTab);
      setActiveTab(propActiveTab);
    }
  }, [propActiveTab, activeTab]);

  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative size-full" data-name="mission-control">
      <Tab activeTab={activeTab} onTabChange={handleTabChange} />
      {activeTab === 'earth' ? (
        <ActinosContainer 
          gridSize={gridSize}
          selectedPreset={selectedPreset}
          onSurprise={handleSurprise}
          onPresetSelect={handlePresetSelect}
          onGridSizeChange={handleGridSizeChange}
          currentConfig={currentConfig}
          onConfigChange={onConfigChange}
          activeTab={activeTab}
        />
      ) : (
        <SpaceControl 
          currentConfig={currentConfig}
          onConfigChange={onConfigChange}
        />
      )}
    </div>
  );
}