import React, { useState } from 'react';
import { DropActionBox } from './DropActionBox';
import svgPaths from "../../imports/svg-051hfg6op8";
import { playHoverSound, playClickSound } from '../../utils/sounds';

function EllipsisIcon({ isActive }: { isActive: boolean }) {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]">
      <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
          <path d={svgPaths.pc0e3800} fill={isActive ? "#222328" : "#CDD0D5"} />
        </svg>
      </div>
    </div>
  );
}

interface DropdownActionProps {
  disabled?: boolean;
  onDownloadPNG?: () => void;
  onDownloadJPEG?: () => void;
  onDownloadGIF?: () => void;
  onCopySVG?: () => void;
  selectedSize?: string;
  sizeOptions?: string[];
  onSizeChange?: (value: string) => void;
}

export default function DropdownAction({ 
  disabled = false,
  onDownloadPNG,
  onDownloadJPEG,
  onDownloadGIF,
  onCopySVG,
  selectedSize,
  sizeOptions,
  onSizeChange
}: DropdownActionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (!disabled) {
      playClickSound();
      setIsOpen(!isOpen);
    }
  };

  const handleActionClick = (action?: () => void) => {
    console.log("🎯 DropdownAction handleActionClick called", { hasAction: !!action });
    if (action) {
      playClickSound();
      console.log("🔊 Calling action function...");
      action();
    } else {
      console.warn("⚠️ No action provided to handleActionClick");
    }
    setIsOpen(false); // Close dropdown after action
  };

  return (
    <div className="relative">
      {/* EllipsisButton */}
      <button 
        onClick={handleToggle}
        onMouseEnter={() => !disabled && playHoverSound()}
        disabled={disabled}
        className={`${
          isOpen ? 'bg-[#53bf5a]' : 'bg-[#4d4d56]'
        } relative rounded-bl-[4px] rounded-br-[12px] rounded-tl-[4px] rounded-tr-[12px] shrink-0 size-[32px] transition-colors ${
          disabled ? 'opacity-50 cursor-not-allowed' : 
          isOpen ? 'hover:bg-[#5fcb66]' : 'hover:bg-[#565661]'
        } cursor-pointer`}
      >
        <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
          <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[24px] py-[6px] relative size-[32px]">
            <EllipsisIcon isActive={isOpen} />
          </div>
        </div>
      </button>

      {/* DropActionBox Organism - positioned absolutely */}
      {isOpen && !disabled && (
        <div className="absolute top-[36px] right-0 z-50">
          <DropActionBox 
            selectedSize={selectedSize}
            sizeOptions={sizeOptions}
            onSizeChange={onSizeChange}
            onDownloadPNG={() => handleActionClick(onDownloadPNG)}
            onDownloadJPEG={() => handleActionClick(onDownloadJPEG)}
            onDownloadGIF={() => handleActionClick(onDownloadGIF)}
            onCopySVG={() => handleActionClick(onCopySVG)}
          />
        </div>
      )}
      
      {/* Click outside to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}