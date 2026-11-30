import React from 'react';
import Button from './Button';

interface GeneratingToastProps {
  /** Progress percentage (0-100) */
  progress: number;
  /** Toast message (e.g., "Generating GIF", "Copying SVG") */
  message?: string;
  /** Optional cancel handler */
  onCancel?: () => void;
  /** Whether the operation was cancelled */
  cancelled?: boolean;
}

/**
 * Generating Toast Component
 * 
 * Interactive progress toast matching Figma design with animated gradient border,
 * dynamic progress display, and optional cancel button.
 * 
 * Features:
 * - Dark background with animated green gradient border (Raycast-style)
 * - Traveling gradient animation around edges
 * - Dynamic progress percentage display
 * - Cancel button with hover states
 * - Cancelled state display
 * - Exact Figma dimensions and styling
 */
export function GeneratingToast({
  progress,
  message = "Generating GIF",
  onCancel,
  cancelled = false
}: GeneratingToastProps) {
  const progressText = cancelled 
    ? `${message} cancelled` 
    : `${message}.. ..]${Math.round(progress)}%[..`;

  return (
    <div 
      className="relative w-[360px] h-[58px] animate-in fade-in duration-200" 
      data-name="generating-toast"
    >
      {/* Animated gradient border container */}
      <div className="absolute inset-0 overflow-hidden rounded-[2px]">
        {/* Rotating gradient background */}
        <div 
          className="absolute inset-0"
          style={{
            background: cancelled 
              ? 'linear-gradient(90deg, #4dff4c, #108317)'
              : 'conic-gradient(from 0deg, #4dff4c, #108317, #4dff4c, #108317, #4dff4c)',
            animation: cancelled ? 'none' : 'rotate-border 3s linear infinite',
          }}
        />
        {/* Mask to create border effect */}
        <div 
          className="absolute inset-[1px] bg-[#192123] rounded-[1px]"
        />
      </div>
      
      {/* Content layer */}
      <div className="relative flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[24px] py-[20px] relative size-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#108317] text-[14px] text-nowrap whitespace-pre transition-all duration-150">
            {progressText}
          </p>
          {onCancel && !cancelled && (
            <Button 
              variant="link" 
              onClick={onCancel}
              hideDefaultIcon
            >
              cancel
            </Button>
          )}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes rotate-border {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}

export default GeneratingToast;
