import React, { useState, useEffect } from 'react';
import Select from './Select';
import RadioButton from './RadioButton';
import FigmaDropdown from './FigmaDropdown';
import svgPaths from "../../imports/svg-r3ba2uq1ke";

import { PixelationConfig, TransparencyMode, PathQuality, AmbientAnimation } from '../../utils/pixelation';
import { playHoverSound, playClickSound } from '../../utils/sounds';

interface SpaceControlProps {
  currentConfig: PixelationConfig;
  onConfigChange: (config: PixelationConfig) => void;
}

const SpaceControl: React.FC<SpaceControlProps> = ({
  currentConfig,
  onConfigChange
}) => {
  // Space tab state - NEW CONFIGURATION
  const [transparencyMode, setTransparencyMode] = useState<TransparencyMode>('preserve');
  const [pathQuality, setPathQuality] = useState<PathQuality>('balanced');
  const [colorCount, setColorCount] = useState<number>(4); // Controls Earth tab color holders
  const [ambientAnimation, setAmbientAnimation] = useState<AmbientAnimation>('static');
  const [selectedShape, setSelectedShape] = useState<'square' | 'circle' | 'diamond' | 'star' | 'triangle' | 'hexagon'>('square');

  // Sync state with unified config changes
  useEffect(() => {
    console.log('🚀 SpaceControl syncing with UNIFIED config:', {
      config: currentConfig,
      syncedWithEarthTab: true,
      realTimeUpdates: true
    });
    if (currentConfig) {
      // Core controls from unified config
      setTransparencyMode(currentConfig.transparencyMode || 'preserve');
      setSelectedShape(currentConfig.pixelShape as 'square' | 'circle' | 'diamond' | 'star' | 'triangle' | 'hexagon' || 'square');
      
      // Space-specific features from unified config
      setPathQuality(currentConfig.pathQuality || 'balanced');
      setColorCount(currentConfig.colorCount || 4);
      setAmbientAnimation(currentConfig.ambientAnimation || 'static');
    }
  }, [currentConfig]);

  // Helper function to create updated config
  const createUpdatedConfig = (overrides: Partial<PixelationConfig> = {}): PixelationConfig => ({
    gridSize: currentConfig.gridSize || 14, // Use from current config, don't manage in Space tab
    pixelShape: selectedShape,
    transparencyMode: transparencyMode,
    colorPalette: currentConfig.colorPalette || ['#1fcf00', '#53bf5a', '#4d4d56', '#ff00ee'],
    backgroundColor: currentConfig.backgroundColor || currentConfig.colorPalette?.[0] || '#1fcf00',
    // New Space-specific features
    pathQuality: pathQuality,
    ambientAnimation: ambientAnimation,
    colorCount: colorCount, // This controls Earth tab's color holder count
    ...overrides
  });

  // Handle transparency mode change  
  const handleTransparencyModeChange = (mode: string) => {
    const transparencyMode = mode as TransparencyMode;
    setTransparencyMode(transparencyMode);
    onConfigChange?.(createUpdatedConfig({ transparencyMode }));
  };

  // Handle path quality change
  const handlePathQualityChange = (quality: string) => {
    const pathQuality = quality as PathQuality;
    setPathQuality(pathQuality);
    onConfigChange?.(createUpdatedConfig({ pathQuality }));
  };

  // Handle color count change (affects Earth tab)
  const handleColorCountChange = (count: number) => {
    setColorCount(count);
    onConfigChange?.(createUpdatedConfig({ colorCount: count }));
  };

  // Handle ambient animation change
  const handleAmbientAnimationChange = (animation: string) => {
    const ambientAnimation = animation as AmbientAnimation;
    setAmbientAnimation(ambientAnimation);
    onConfigChange?.(createUpdatedConfig({ ambientAnimation }));
  };

  // Handle shape selection
  const handleShapeSelect = (shape: 'square' | 'circle' | 'diamond' | 'star' | 'triangle' | 'hexagon') => {
    setSelectedShape(shape);
    onConfigChange?.(createUpdatedConfig({ pixelShape: shape }));
  };

  // Get user-friendly labels
  const getTransparencyLabel = () => {
    switch (transparencyMode) {
      case 'preserve': return 'Preserve';
      case 'replace': return 'Replace';
      case 'remove': return 'Transparent';
      case 'checkboard': return 'Checkboard';
      default: return 'Preserve';
    }
  };

  const getPathQualityLabel = () => {
    switch (pathQuality) {
      case 'high_fidelity': return 'High Fidelity';
      case 'balanced': return 'Balanced';
      case 'minimal': return 'Minimal';
      default: return 'Balanced';
    }
  };

  const getAnimationLabel = () => {
    switch (ambientAnimation) {
      case 'static': return 'Animation: None';
      case 'glitter_pixel': return 'Animation: Glitter Pixel ✨';
      case 'pulse_breathe': return 'Animation: Pulse & Breathe 💫';
      case 'pixel_scanline': return 'Animation: Pixel Scanline ⚡';
      case 'electric_flicker': return 'Animation: Electric Flicker ⚡';
      case 'cosmic_drift': return 'Animation: Cosmic Drift 🌌';
      default: return 'Animation: None';
    }
  };

  // Icon components - using exact Figma structure
  function DropdownIcon() {
    return (
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
        <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g id="Frame">
              <path d={svgPaths.p2b0c3c00} fill="var(--fill-0, #CDD0D5)" id="Vector" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  function AnimationIcon() {
    return (
      <div className="relative shrink-0 size-[32px]" data-name="radix-icons:value-none">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <g id="radix-icons:value-none">
            <path d={svgPaths.p1c53ab00} fill="var(--fill-0, #CDD0D5)" id="Vector" />
          </g>
        </svg>
      </div>
    );
  }

  // Core Control - Following exact Figma design
  function CoreControl() {
    const transparencyOptions = [
      { value: 'preserve', label: 'Transparent' },
      { value: 'replace', label: 'Fill with White' },
      { value: 'remove', label: 'Remove Transparency' },
      { value: 'checkboard', label: 'Checkboard Pattern' },
    ];

    return (
      <FigmaDropdown
        options={transparencyOptions}
        selectedValue={transparencyMode}
        onSelect={(value) => handleTransparencyModeChange(value as TransparencyMode)}
        className="w-full"
      />
    );
  }

  // Path Quality - Following exact Figma design
  function PathQuality() {
    const pathQualityOptions = [
      { value: 'high_fidelity', label: 'High Fidelity' },
      { value: 'balanced', label: 'Balanced' },
      { value: 'minimal', label: 'Minimal' },
    ];

    return (
      <FigmaDropdown
        options={pathQualityOptions}
        selectedValue={pathQuality}
        onSelect={(value) => handlePathQualityChange(value as PathQuality)}
        className="w-full"
      />
    );
  }

  // Colors Control - Following exact Figma design  
  function PathQuality1() {
    const colorCountOptions = [
      { value: '1', label: 'Colors: 1' },
      { value: '2', label: 'Colors: 2' },
      { value: '3', label: 'Colors: 3' },
      { value: '4', label: 'Colors: 4' },
    ];

    return (
      <FigmaDropdown
        options={colorCountOptions}
        selectedValue={colorCount.toString()}
        onSelect={(value) => handleColorCountChange(parseInt(value))}
        className="w-full"
      />
    );
  }

  // Animation Control - Following exact Figma design with new structure and active indicator
  function Animation() {
    const animationOptions = [
      { value: 'static', label: 'Static' },
      { value: 'glitter_pixel', label: 'Glitter Pixel' },
      { value: 'pulse_breathe', label: 'Pulse Breathe' },
      { value: 'pixel_scanline', label: 'Pixel Scanline' },
      { value: 'electric_flicker', label: 'Electric Flicker' },
      { value: 'cosmic_drift', label: 'Cosmic Drift' },
    ];
    
    return (
      <div className="basis-0 grow min-h-px min-w-px h-full w-full">
        <FigmaDropdown
          options={animationOptions}
          selectedValue={ambientAnimation}
          onSelect={(value) => handleAmbientAnimationChange(value as AmbientAnimation)}
          className="w-full h-full"
        />
      </div>
    );
  }

  // Action Box - Following exact Figma design with h-full
  function ActionBox() {
    return (
      <div className="basis-0 content-stretch flex flex-col gap-[4px] grow h-full items-start min-h-px min-w-px relative shrink-0" data-name="action-box">
        <CoreControl />
        <PathQuality />
        <PathQuality1 />
        <Animation />
      </div>
    );
  }

  // Shape Selection Components - Optimized to fit within 188px container height
  function ShapeSelection({ shape, isSelected }: { shape: 'square', isSelected: boolean }) {
    return (
      <div 
        className="relative shrink-0 size-[18px] cursor-pointer" 
        data-name="shape-selection"
        onClick={() => {
          playClickSound();
          handleShapeSelect('square');
        }}
        onMouseEnter={playHoverSound}
      >
        <div className={`absolute inset-[8.33%_8.34%_8.33%_8.33%] ${isSelected ? 'bg-[#53bf5a]' : 'bg-[#222328] hover:bg-[#2a2a30]'} transition-all duration-150`} data-name="idle" />
      </div>
    );
  }

  function ShapeSelection1({ shape, isSelected }: { shape: 'circle', isSelected: boolean }) {
    return (
      <div 
        className="relative shrink-0 size-[18px] cursor-pointer" 
        data-name="shape-selection"
        onClick={() => {
          playClickSound();
          handleShapeSelect('circle');
        }}
        onMouseEnter={playHoverSound}
      >
        <div className={`absolute inset-[8.33%_8.34%_8.33%_8.33%] rounded-[832.5px] ${isSelected ? 'bg-[#53bf5a]' : 'bg-[#222328] hover:bg-[#2a2a30]'} transition-all duration-150`} data-name="circle" />
      </div>
    );
  }

  function ShapeSelection2({ shape, isSelected }: { shape: 'diamond', isSelected: boolean }) {
    return (
      <div 
        className="relative shrink-0 size-[18px] cursor-pointer" 
        data-name="shape-selection"
        onClick={() => {
          playClickSound();
          handleShapeSelect('diamond');
        }}
        onMouseEnter={playHoverSound}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <g id="shape-selection">
            <path d="M 12 2 L 22 12 L 12 22 L 2 12 Z" fill={isSelected ? '#53bf5a' : '#222328'} className="hover:fill-[#2a2a30] transition-all duration-150" id="diamond" />
          </g>
        </svg>
      </div>
    );
  }

  function ShapeSelection2a({ shape, isSelected }: { shape: 'star', isSelected: boolean }) {
    return (
      <div 
        className="relative shrink-0 size-[18px] cursor-pointer" 
        data-name="shape-selection"
        onClick={() => {
          playClickSound();
          handleShapeSelect('star');
        }}
        onMouseEnter={playHoverSound}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <g id="shape-selection">
            <path d={svgPaths.p181de80} fill={isSelected ? '#53bf5a' : '#222328'} className="hover:fill-[#2a2a30] transition-all duration-150" id="star" />
          </g>
        </svg>
      </div>
    );
  }

  function ShapeSelection3({ shape, isSelected }: { shape: 'triangle', isSelected: boolean }) {
    return (
      <div 
        className="relative shrink-0 size-[18px] cursor-pointer" 
        data-name="shape-selection"
        onClick={() => {
          playClickSound();
          handleShapeSelect('triangle');
        }}
        onMouseEnter={playHoverSound}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <g id="shape-selection">
            <path d={svgPaths.p6d9be00} fill={isSelected ? '#53bf5a' : '#222328'} className="hover:fill-[#2a2a30] transition-all duration-150" id="triangle" />
          </g>
        </svg>
      </div>
    );
  }

  function ShapeSelection4({ shape, isSelected }: { shape: 'hexagon', isSelected: boolean }) {
    return (
      <div 
        className="relative shrink-0 size-[18px] cursor-pointer" 
        data-name="shape-selection"
        onClick={() => {
          playClickSound();
          handleShapeSelect('hexagon');
        }}
        onMouseEnter={playHoverSound}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
          <g id="shape-selection">
            <path d={svgPaths.p31670180} fill={isSelected ? '#53bf5a' : '#222328'} className="hover:fill-[#2a2a30] transition-all duration-150" id="hexagon" />
          </g>
        </svg>
      </div>
    );
  }

  // Shape Selector - Space-between distribution for even spacing
  function ShapeSelector() {
    return (
      <div className="bg-[#4d4d56] box-border content-stretch flex flex-col justify-between h-full items-start px-[16px] py-[12px] relative rounded-[6px]" data-name="shape-selector">
        <ShapeSelection shape="square" isSelected={selectedShape === 'square'} />
        <ShapeSelection1 shape="circle" isSelected={selectedShape === 'circle'} />
        <ShapeSelection2 shape="diamond" isSelected={selectedShape === 'diamond'} />
        <ShapeSelection2a shape="star" isSelected={selectedShape === 'star'} />
        <ShapeSelection3 shape="triangle" isSelected={selectedShape === 'triangle'} />
        <ShapeSelection4 shape="hexagon" isSelected={selectedShape === 'hexagon'} />
      </div>
    );
  }

  // Actions Container - Following exact Figma design with h-[212px]
  function ActinosContainer() {
    return (
      <div className="bg-[#222328] h-[212px] relative rounded-[12px] shrink-0 w-full" data-name="actinos-container">
        <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[14px_34px_38.2px_0px_rgba(0,0,0,0.25)]" />
        <div className="flex flex-row justify-center size-full">
          <div className="box-border content-stretch flex gap-[4px] h-[212px] items-start justify-center p-[12px] relative w-full">
            <ActionBox />
            <div className="flex h-full items-center justify-center relative shrink-0">
              <div className="flex-none h-full scale-y-[-100%]">
                <ShapeSelector />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Space Control Layout - Following exact Figma design
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative size-full" data-name="space-control">
      <ActinosContainer />
    </div>
  );
};

export default SpaceControl;