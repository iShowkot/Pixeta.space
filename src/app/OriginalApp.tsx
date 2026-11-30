import React, { useState, useRef, useCallback, useEffect } from 'react';
import ControlBody from './components/redesign/ControlBody';
import MissionControl from './components/redesign/MissionControl';
import SpaceControl from './components/redesign/SpaceControl';
import Canvas from './components/redesign/Canvas';
import DropdownAction from './components/redesign/DropdownAction';
import SpecialButton from './components/redesign/SpecialButton';
import svgPaths from "./imports/svg-051hfg6op8";

import { PixelationConfig, pixelateSVG } from './utils/pixelation';

// Types
interface AppState {
  svgContent: string | null;
  svgFile: File | null;
  pixelatedData: ImageData | null;
  config: PixelationConfig;
  isProcessing: boolean;
  activeTab: 'earth' | 'space'; // Add tab state
}

// Default settings
const defaultConfig: PixelationConfig = {
  gridSize: 14,
  pixelShape: 'square',
  transparencyMode: 'preserve',
  colorPalette: ['#FF00EE', '#53BF5A', '#4D4D56', '#CDD0D5']
};

// Canvas Area Components - Following primary button behavior

function UploadButton({ onUpload }: { onUpload: () => void }) {
  return (
    <button 
      onClick={onUpload}
      className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[12px] shrink-0 transition-all duration-150 ease-out group hover:bg-[#5a5a62] cursor-pointer"
      style={{
        backgroundColor: "var(--figma-actions-bg)"
      }}
    >
      <div className="relative shrink-0 size-[16px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path 
            d={svgPaths.p2efc3b00} 
            className="fill-[var(--figma-text-icons-light)] group-hover:!fill-[var(--figma-accent)] transition-colors duration-150 ease-out"
          />
        </svg>
      </div>
      <div 
        className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap transition-colors duration-150 ease-out"
        style={{ color: "var(--figma-text-icons-light)" }}
      >
        <p className="leading-[18px] whitespace-pre group-hover:!text-[#53bf5a]">Upload Icon</p>
      </div>
    </button>
  );
}

// Icons now inline following primary button pattern

function DownloadSvgButton({ onDownload, disabled }: { onDownload: () => void; disabled: boolean }) {
  return (
    <button 
      onClick={onDownload}
      disabled={disabled}
      className={`box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-bl-[12px] rounded-br-[4px] rounded-tl-[12px] rounded-tr-[4px] shrink-0 transition-all duration-150 ease-out group ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#5a5a62] cursor-pointer'
      }`}
      style={{
        backgroundColor: "var(--figma-actions-bg)"
      }}
    >
      <div className="relative shrink-0 size-[16px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path 
            d={svgPaths.p2cc3e000} 
            className={`fill-[var(--figma-text-icons-light)] transition-colors duration-150 ease-out ${!disabled ? 'group-hover:!fill-[var(--figma-accent)]' : ''}`}
          />
        </svg>
      </div>
      <div 
        className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap transition-colors duration-150 ease-out"
        style={{ color: "var(--figma-text-icons-light)" }}
      >
        <p className={`leading-[18px] whitespace-pre ${!disabled ? 'group-hover:!text-[#53bf5a]' : ''}`}>SVG</p>
      </div>
    </button>
  );
}

// EllipsisButton components moved to DropdownAction organism

function DownloadGroup({ onDownloadSvg, disabled }: { 
  onDownloadSvg: () => void; 
  disabled: boolean;
}) {
  // Download handlers for the DropActionBox organism
  const handleDownloadPNG = useCallback(() => {
    console.log('Download PNG');
    // TODO: Implement PNG download functionality
  }, []);

  const handleDownloadJPEG = useCallback(() => {
    console.log('Download JPEG');
    // TODO: Implement JPEG download functionality
  }, []);

  const handleDownloadArchive = useCallback(() => {
    console.log('Download Archive');
    // TODO: Implement ZIP download functionality
  }, []);

  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0">
      <DownloadSvgButton onDownload={onDownloadSvg} disabled={disabled} />
      <DropdownAction 
        disabled={disabled}
        onDownloadPNG={handleDownloadPNG}
        onDownloadJPEG={handleDownloadJPEG}
        onDownloadSVG={onDownloadSvg}
        onDownloadArchive={handleDownloadArchive}
      />
    </div>
  );
}

function Actions({ onUpload, onDownloadSvg, hasContent }: {
  onUpload: () => void;
  onDownloadSvg: () => void;
  hasContent: boolean;
}) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <UploadButton onUpload={onUpload} />
      <DownloadGroup 
        onDownloadSvg={onDownloadSvg} 
        disabled={!hasContent}
      />
    </div>
  );
}

function UploadAnimation() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        if (prev === '...') return '';
        return prev + '.';
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[15px] relative shrink-0 w-[267px]">
      <div className="absolute font-['Orbit:Regular',_sans-serif] leading-[0] left-0 not-italic text-[12px] text-white top-0 w-[312px]">
        <p className="leading-[normal] whitespace-pre-wrap">{`<  u p l o a d   s o m e t h i n g  ${dots}>`}</p>
      </div>
    </div>
  );
}

function PixelCanvas({ svgContent, pixelatedData, isProcessing }: {
  svgContent: string | null;
  pixelatedData: ImageData | null;
  isProcessing: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !pixelatedData) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Scale up the pixelated data to fit the canvas
    const scaleFactor = Math.min(200 / pixelatedData.width, 200 / pixelatedData.height);
    const scaledWidth = pixelatedData.width * scaleFactor;
    const scaledHeight = pixelatedData.height * scaleFactor;
    
    // Create temporary canvas for scaling
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = pixelatedData.width;
    tempCanvas.height = pixelatedData.height;
    const tempCtx = tempCanvas.getContext('2d');
    
    if (tempCtx) {
      tempCtx.putImageData(pixelatedData, 0, 0);
      
      // Disable image smoothing for crisp pixels
      ctx.imageSmoothingEnabled = false;
      
      // Center the image on canvas
      const offsetX = (200 - scaledWidth) / 2;
      const offsetY = (200 - scaledHeight) / 2;
      
      ctx.drawImage(tempCanvas, offsetX, offsetY, scaledWidth, scaledHeight);
    }
  }, [pixelatedData]);

  if (isProcessing) {
    return (
      <div className="h-[15px] relative shrink-0 w-[267px] animate-pulse">
        <div className="absolute font-['Orbit:Regular',_sans-serif] leading-[0] left-0 not-italic text-[12px] text-white top-0 w-[312px]">
          <p className="leading-[normal] whitespace-pre-wrap">{`<  p r o c e s s i n g . . .  >`}</p>
        </div>
      </div>
    );
  }

  if (!svgContent) {
    return <UploadAnimation />;
  }

  return (
    <div className="flex flex-col items-center gap-[10px]">
      <canvas 
        ref={canvasRef}
        width={200}
        height={200}
        className="border border-[#55db54] rounded-[4px] bg-[#012a26] transition-all duration-300"
      />
      <div className="font-['Orbit:Regular',_sans-serif] text-[10px] text-[#53bf5a] opacity-75">
        <p className="leading-[normal]">Pixelated Preview</p>
      </div>
    </div>
  );
}

// Removed - using Canvas organism directly

function CanvasArea({ 
  svgContent,
  pixelatedData,
  isProcessing,
  onUpload,
  onDownloadSvg,
  config
}: {
  svgContent: string | null;
  pixelatedData: ImageData | null;
  isProcessing: boolean;
  onUpload: () => void;
  onDownloadSvg: () => void;
  config: PixelationConfig;
}) {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0">
      <Actions 
        onUpload={onUpload}
        onDownloadSvg={onDownloadSvg}
        hasContent={!!svgContent}
      />
      <Canvas 
        state={svgContent ? 'active' : 'empty'} 
        svgContent={svgContent}
        pixelatedData={pixelatedData}
        config={config}
      />
    </div>
  );
}

export default function OriginalApp() {
  // State Management
  const [state, setState] = useState<AppState>({
    svgContent: null,
    svgFile: null,
    pixelatedData: null,
    config: defaultConfig,
    isProcessing: false,
    activeTab: 'earth' // Default to Earth tab
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Pixelate the current SVG with the given config
  const processPixelation = useCallback(async (svgContent: string, config: PixelationConfig) => {
    if (!svgContent || !config) {
      console.warn('Missing svgContent or config for pixelation');
      return;
    }
    
    setState(prev => ({ ...prev, isProcessing: true }));
    
    try {
      const pixelatedData = await pixelateSVG(svgContent, config);
      setState(prev => ({
        ...prev,
        pixelatedData,
        isProcessing: false
      }));
    } catch (error) {
      console.error('Pixelation failed:', error);
      setState(prev => ({ ...prev, isProcessing: false }));
    }
  }, []);

  // Handle config changes from MissionControl
  const handleConfigChange = useCallback((newConfig: PixelationConfig) => {
    setState(prev => {
      // Only update if config actually changed
      if (JSON.stringify(prev.config) === JSON.stringify(newConfig)) {
        return prev;
      }
      
      // If we have SVG content, re-pixelate with new config
      if (prev.svgContent) {
        processPixelation(prev.svgContent, newConfig);
      }
      
      return { ...prev, config: newConfig };
    });
  }, [processPixelation]);

  // Special Button Handlers
  const handleSurprise = useCallback(() => {
    // Generate a random pixelation configuration
    const randomGridSizes = [4, 8, 12, 16, 20, 24, 32, 48, 64];
    const pixelShapes = ['square', 'circle'] as const;
    const transparencyModes = ['preserve', 'opaque', 'transparent'] as const;
    const colorPalettes = [
      ['#FF00EE', '#53BF5A', '#4D4D56', '#CDD0D5'], // Original
      ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'], // Ocean
      ['#FFD93D', '#6BCF7F', '#4D96FF', '#9B59B6'], // Bright
      ['#F39C12', '#E74C3C', '#9B59B6', '#3498DB'], // Sunset
      ['#2ECC71', '#E67E22', '#E74C3C', '#8E44AD'], // Nature
    ];

    const randomConfig: PixelationConfig = {
      gridSize: randomGridSizes[Math.floor(Math.random() * randomGridSizes.length)],
      pixelShape: pixelShapes[Math.floor(Math.random() * pixelShapes.length)],
      transparencyMode: transparencyModes[Math.floor(Math.random() * transparencyModes.length)],
      colorPalette: colorPalettes[Math.floor(Math.random() * colorPalettes.length)]
    };

    console.log('🎉 Surprise! Random config applied:', randomConfig);
    handleConfigChange(randomConfig);
  }, [handleConfigChange]);

  const handleRestore = useCallback(() => {
    console.log('🔄 Restoring to default configuration');
    handleConfigChange(defaultConfig);
  }, [handleConfigChange]);

  // Event Handlers
  const handleUpload = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.includes('svg')) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const svgContent = e.target?.result as string;
      
      setState(prev => {
        const newState = {
          ...prev,
          svgContent,
          svgFile: file
        };
        
        // Process pixelation with CURRENT config after state update
        setTimeout(() => {
          processPixelation(svgContent, prev.config);
        }, 0);
        
        return newState;
      });
    };
    reader.readAsText(file);
  }, [processPixelation]);

  const handleDownloadSvg = useCallback(() => {
    if (!state.svgContent) return;
    
    const blob = new Blob([state.svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pixelated-icon.svg';
    a.click();
    URL.revokeObjectURL(url);
  }, [state.svgContent]);

  // Tab Switcher Component - Extracted from MissionControl
  function TabSwitcher({ activeTab, onTabChange }: {
    activeTab: 'earth' | 'space';
    onTabChange: (tab: 'earth' | 'space') => void;
  }) {
    const handleEarthClick = () => {
      onTabChange('earth');
    };

    const handleSpaceClick = () => {
      onTabChange('space');
    };

    return (
      <div className="content-stretch flex gap-[4px] items-start justify-center relative shrink-0 w-[220px]" data-name="tab">
        {/* EARTH Button - Active when activeTab is 'earth' */}
        <div className="basis-0 grow min-h-px min-w-px shrink-0">
          <button
            onClick={handleEarthClick}
            className={`
              relative transition-all duration-150 ease-out group h-[32px] w-full rounded-bl-[99px] rounded-br-[8px] rounded-tl-[99px] rounded-tr-[8px]
              ${activeTab === 'earth' ? '' : 'hover:bg-[#5a5a62]'}
            `}
            style={{
              backgroundColor: activeTab === 'earth'
                ? "var(--figma-accent)"
                : "var(--figma-actions-bg)",
              boxShadow: activeTab === 'earth'
                ? "0px 4px 34px 0px rgba(83,191,90,0.4)"
                : undefined,
            }}
          >
            <div 
              className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic text-[12px] text-nowrap transition-colors duration-150 ease-out"
              style={{ color: activeTab === 'earth' ? '#000' : 'var(--figma-text-icons-light)' }}
            >
              <p className={`leading-[18px] whitespace-pre ${activeTab === 'earth' ? '' : 'group-hover:!text-[#53bf5a]'}`}>
                ]..EARTH..[
              </p>
            </div>
          </button>
        </div>

        {/* SPACE Button - Active when activeTab is 'space' */}
        <div className="basis-0 grow min-h-px min-w-px shrink-0">
          <button
            onClick={handleSpaceClick}
            className={`
              relative transition-all duration-150 ease-out group h-[32px] w-full rounded-bl-[8px] rounded-br-[99px] rounded-tl-[8px] rounded-tr-[99px]
              ${activeTab === 'space' ? '' : 'hover:bg-[#5a5a62]'}
            `}
            style={{
              backgroundColor: activeTab === 'space'
                ? "var(--figma-accent)"
                : "var(--figma-actions-bg)",
              boxShadow: activeTab === 'space'
                ? "0px 4px 34px 0px rgba(83,191,90,0.4)"
                : undefined,
            }}
          >
            <div 
              className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic text-[12px] text-nowrap transition-colors duration-150 ease-out"
              style={{ color: activeTab === 'space' ? '#000' : 'var(--figma-text-icons-light)' }}
            >
              <p className={`leading-[18px] whitespace-pre ${activeTab === 'space' ? '' : 'group-hover:!text-[#53bf5a]'}`}>
                ..]SPACE[..
              </p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // Mission Control Container - Now handles tab switching at top level
  function Functions({ 
    state,
    onUpload,
    onDownloadSvg
  }: {
    state: AppState;
    onUpload: () => void;
    onDownloadSvg: () => void;
  }) {
    const handleTabChange = (tab: 'earth' | 'space') => {
      setState(prev => ({ ...prev, activeTab: tab }));
    };

    return (
      <div className="absolute content-stretch flex gap-[29px] items-start left-[238.11px] top-[270px] w-[833px]" data-name="functions">
        <CanvasArea 
          svgContent={state.svgContent}
          pixelatedData={state.pixelatedData}
          isProcessing={state.isProcessing}
          onUpload={onUpload}
          onDownloadSvg={onDownloadSvg}
          config={state.config}
        />
        <div className="w-[370px]">
          {/* Tab Switcher at top */}
          <div className="mb-[14px] flex justify-start">
            <div className="content-stretch flex gap-[4px] items-start justify-center relative shrink-0 w-[220px]" data-name="tab">
              {/* EARTH Button - Exact Figma Structure */}
              <div 
                className={`basis-0 grow h-[32px] min-h-px min-w-px relative rounded-bl-[99px] rounded-br-[4px] rounded-tl-[99px] rounded-tr-[4px] shrink-0 transition-all duration-150 ease-out cursor-pointer group ${
                  state.activeTab === 'earth' ? '' : 'hover:bg-[#5a5a62]'
                }`}
                style={{
                  backgroundColor: state.activeTab === 'earth' ? "#53bf5a" : "#4d4d56",
                  boxShadow: state.activeTab === 'earth' ? "0px 4px 34px 0px rgba(83,191,90,0.4)" : undefined,
                }}
                data-name="earth"
                onClick={() => handleTabChange('earth')}
              >
                <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
                  <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
                    <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
                      <p 
                        className={`leading-[18px] whitespace-pre transition-colors duration-150 ease-out ${
                          state.activeTab === 'earth' ? '' : 'group-hover:!text-[#53bf5a]'
                        }`}
                        style={{ color: state.activeTab === 'earth' ? '#192123' : '#cdd0d5' }}
                      >
                        ..]EARTH[..
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SPACE Button - Exact Figma Structure */}
              <div 
                className={`basis-0 grow h-[32px] min-h-px min-w-px relative rounded-bl-[4px] rounded-br-[99px] rounded-tl-[4px] rounded-tr-[99px] shrink-0 transition-all duration-150 ease-out cursor-pointer group ${
                  state.activeTab === 'space' ? '' : 'hover:bg-[#5a5a62]'
                }`}
                style={{
                  backgroundColor: state.activeTab === 'space' ? "#53bf5a" : "#4d4d56",
                  boxShadow: state.activeTab === 'space' ? "0px 4px 34px 0px rgba(83,191,90,0.4)" : undefined,
                }}
                data-name="space"
                onClick={() => handleTabChange('space')}
              >
                <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
                  <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
                    <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
                      <p 
                        className={`leading-[18px] whitespace-pre transition-colors duration-150 ease-out ${
                          state.activeTab === 'space' ? '' : 'group-hover:!text-[#53bf5a]'
                        }`}
                        style={{ color: state.activeTab === 'space' ? '#192123' : '#cdd0d5' }}
                      >
                        ..]SPACE[..
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Conditional Content based on active tab */}
          {state.activeTab === 'earth' ? (
            <MissionControl 
              currentConfig={state.config}
              onConfigChange={handleConfigChange}
            />
          ) : (
            <SpaceControl 
              currentConfig={state.config}
              onConfigChange={handleConfigChange}
            />
          )}
          
          {/* Special Button - Magic configuration generator */}
          <div className="mt-[14px]">
            <SpecialButton 
              onSurprise={handleSurprise}
              onRestore={handleRestore}
            />
          </div>
        </div>
      </div>
    );
  }

  // Removed showDropActionBox state - now handled internally by DropdownAction component

  return (
    <div className="bg-black min-h-screen w-full flex items-center justify-center overflow-auto">
      {/* Fixed-size centered app container - slightly above center */}
      <div className="relative w-[1280px] h-[720px] flex-shrink-0 -mt-16">
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".svg,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />
        
        {/* New ControlBody organism - complete unified base */}
        <ControlBody />
        
        {/* Functional UI components positioned absolutely to match Figma design */}
        <Functions 
          state={state}
          onUpload={handleUpload}
          onDownloadSvg={handleDownloadSvg}
        />
      </div>
    </div>
  );
}