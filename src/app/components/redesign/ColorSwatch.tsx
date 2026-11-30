import React, { useState } from 'react';
import svgPaths from "../../imports/svg-o0r8t37xls";

// Color swatch component props
export interface ColorSwatchProps {
  /** Currently selected color (hex string or null/undefined for empty) */
  value?: string | null;
  /** Callback when color is changed via color picker */
  onColorChange?: (color: string) => void;
  /** Callback when color is cleared via X button */
  onClear?: () => void;
  /** Callback when main swatch area is clicked (to open color picker) */
  onColorPickerOpen?: () => void;
  /** Whether the swatch is disabled */
  disabled?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Size variant */
  size?: 'default' | 'sm' | 'lg';
  /** Whether to show the default border (can be disabled for custom border systems) */
  showBorder?: boolean;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  value = '#ff00ee',
  onColorChange,
  onClear,
  onColorPickerOpen,
  disabled = false,
  className = '',
  size = 'default',
  showBorder = true
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Handle X button click (clear color)
  const handleClearClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering main click
    if (!disabled && onClear) {
      onClear();
    }
  };

  // Handle main swatch click (open color picker)
  const handleSwatchClick = () => {
    if (!disabled && onColorPickerOpen) {
      onColorPickerOpen();
    }
  };

  // Check if swatch is empty
  const isEmpty = !value || value === '' || value === 'transparent';

  // Size variants
  const sizeClasses = {
    sm: 'h-6',
    default: 'h-8',
    lg: 'h-12'
  };

  return (
    <div 
      className={`
        relative rounded-[99px] cursor-pointer transition-all duration-200 overflow-hidden
        ${sizeClasses[size]} 
        ${disabled ? 'cursor-not-allowed opacity-50' : ''}
        ${className}
      `}
      style={isEmpty ? {
        backgroundImage: `
          linear-gradient(45deg, #CCCCCC 25%, transparent 25%), 
          linear-gradient(-45deg, #CCCCCC 25%, transparent 25%), 
          linear-gradient(45deg, transparent 75%, #CCCCCC 75%), 
          linear-gradient(-45deg, transparent 75%, #CCCCCC 75%)
        `,
        backgroundColor: '#FFFFFF',
        backgroundSize: '8px 8px',
        backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px'
      } : { backgroundColor: value }}
      onClick={handleSwatchClick}
      onMouseEnter={() => !disabled && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-name="color-swatch"
    >

      {/* Border overlay - only show if showBorder is true */}
      {showBorder && (
        <div 
          aria-hidden="true" 
          className={`
            absolute inset-0 pointer-events-none rounded-[99px] border-2 border-solid transition-colors duration-200
            ${isHovered ? 'border-[#53bf5a]' : 'border-[#222328]'}
          `} 
        />
      )}

      {/* Clear icon - only visible on hover */}
      {isHovered && !disabled && (
        <div 
          className="absolute left-1/2 top-2 size-4 translate-x-[-50%] cursor-pointer"
          onClick={handleClearClick}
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
    </div>
  );
};

// Color swatch group component for multiple swatches
export interface ColorSwatchGroupProps {
  /** Array of available colors */
  colors: string[];
  /** Currently selected color */
  value?: string;
  /** Callback when color is selected */
  onChange?: (color: string) => void;
  /** Whether to show clear buttons */
  allowClear?: boolean;
  /** Size variant for all swatches */
  size?: 'default' | 'sm' | 'lg';
  /** Additional CSS classes */
  className?: string;
}

export const ColorSwatchGroup: React.FC<ColorSwatchGroupProps> = ({
  colors,
  value,
  onChange,
  allowClear = true,
  size = 'default',
  className = ''
}) => {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {colors.map((color, index) => (
        <ColorSwatch
          key={`${color}-${index}`}
          value={color}
          size={size}
          onColorPickerOpen={() => onChange?.(color)}
          onClear={allowClear ? () => onChange?.('') : undefined}
          className="w-auto px-4"
        />
      ))}
    </div>
  );
};

export default ColorSwatch;

// Re-export related components
export { ColorPicker } from './ColorPicker';
export { ColorSwatchWithPicker } from './ColorSwatchWithPicker';