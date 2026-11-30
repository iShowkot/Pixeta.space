import React from 'react';

interface CopyToastProps {
  message?: string;
}

/**
 * CopyToast Component
 * 
 * Custom toast notification for clipboard copy feedback
 * Based on Figma design with cosmic theme
 * 
 * Features:
 * - Dark background with green border
 * - Terminal-style brackets in message
 * - Matches app's space/cosmic aesthetic
 */
export default function CopyToast({ 
  message = "..]SVG Copied to your clipboard..[" 
}: CopyToastProps) {
  return (
    <div className="bg-[#192123] relative" data-name="copy-toast">
      <div 
        aria-hidden="true" 
        className="absolute border border-[#4dff4c] border-solid inset-[-0.5px] pointer-events-none" 
      />
      <div className="flex flex-col items-center">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-center px-[24px] py-[20px] relative">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic shrink-0 text-[#108317] text-[14px] text-nowrap whitespace-pre">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
