import React from 'react';
import Button from './Button';
import Icon from './Icon';
import Select from './Select';
import gifIconPaths from "../../imports/svg-gif-icon";
import pngIconPaths from "../../imports/svg-lsznwwqt9w";
import jpegIconPaths from "../../imports/svg-93iye7qo45";

interface DropActionBoxProps {
  /** Size selector dropdown value */
  selectedSize?: string;
  /** Size selector options */
  sizeOptions?: string[];
  /** Size selector change handler */
  onSizeChange?: (value: string) => void;
  /** Download button click handlers */
  onDownloadPNG?: () => void;
  onDownloadJPEG?: () => void;
  onDownloadGIF?: () => void;
  onCopySVG?: () => void;
}

/**
 * Drop Action Box Organism
 * 
 * Exact replica of Figma design with size selector dropdown and download options.
 * Features green accent border, shadow, and proper button states.
 * Uses our atomic DropdownMenu component for proper design consistency.
 * 
 * Features:
 * - Size selector dropdown with chevron icon
 * - 4 download format buttons (PNG, JPEG, GIF, Copy SVG)
 * - Green accent border with shadow
 * - Exact Figma dimensions and spacing
 * - Button hover states matching primary button behavior
 */
export function DropActionBox({
  selectedSize = "Original Size",
  sizeOptions = [
    "Original Size",
    "16×16",
    "32×32", 
    "64×64",
    "128×128"
  ],
  onSizeChange,
  onDownloadPNG,
  onDownloadJPEG,
  onDownloadGIF,
  onCopySVG
}: DropActionBoxProps) {

  return (
    <div className="relative rounded-[12px] size-full" data-name="drop-action-box">
      <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[-24px_28px_28px_0px_rgba(0,0,0,0.29)]" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-start p-[8px] relative size-full bg-[rgba(34,35,40,1)] rounded-[6px] border border-[#53bf5a]">
          <div className="relative w-full" data-name="size-selector-dropdown">
            <Select
              options={sizeOptions}
              value={selectedSize}
              onValueChange={onSizeChange}
              className="w-full"
            />
          </div>
          <div className="content-start flex flex-wrap gap-[4px] items-start relative shrink-0 w-[180px]" data-name="download-options">
            <Button
              variant="primary"
              onClick={onDownloadPNG}
              icon={
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <path d={pngIconPaths.p991d080} className="fill-[var(--figma-text-icons-light)]" />
                  </svg>
                </div>
              }
              className="w-[88px] h-[32px]"
            >
              PNG
            </Button>
            <Button
              variant="primary"
              onClick={onDownloadJPEG}
              icon={
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <path d={jpegIconPaths.pb005e80} className="fill-[var(--figma-text-icons-light)]" />
                  </svg>
                </div>
              }
              className="w-[88px] h-[32px]"
            >
              JPEG
            </Button>
            <Button
              variant="primary"
              onClick={onDownloadGIF}
              icon={
                <div className="relative shrink-0 size-[16px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 256 256">
                    <path d={gifIconPaths.gifPath} className="fill-[var(--figma-text-icons-light)]" />
                  </svg>
                </div>
              }
              className="w-[88px] h-[32px]"
            >
              GIF
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                console.log("🎯 Copy SVG button clicked in DropActionBox");
                if (onCopySVG) {
                  console.log("📋 Calling onCopySVG handler...");
                  onCopySVG();
                } else {
                  console.error("❌ onCopySVG handler is undefined!");
                }
              }}
              icon={<Icon name="duplicate" size={16} />}
              className="w-[88px] h-[32px]"
            >
              Copy
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}