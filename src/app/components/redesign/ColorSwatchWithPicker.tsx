import React, { useState, useRef, useEffect } from 'react';
import { ColorSwatch, ColorSwatchProps } from './ColorSwatch';
import { ColorPicker } from './ColorPicker';

export interface ColorSwatchWithPickerProps extends Omit<ColorSwatchProps, 'onColorPickerOpen'> {
  /** Whether the picker should be positioned above or below */
  placement?: 'top' | 'bottom' | 'auto';
  /** Custom z-index for the picker */
  zIndex?: number;
  /** Custom className for the swatch container */
  className?: string;
  /** Whether to show the default border (can be disabled for custom border systems) */
  showBorder?: boolean;
}

export const ColorSwatchWithPicker: React.FC<ColorSwatchWithPickerProps> = ({
  value,
  onColorChange,
  onClear,
  placement = 'auto',
  zIndex = 1000,
  className,
  showBorder = true,
  ...swatchProps
}) => {
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [pickerPlacement, setPickerPlacement] = useState<'top' | 'bottom'>('bottom');
  const swatchRef = useRef<HTMLDivElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Handle opening the color picker
  const handleOpenPicker = () => {
    setIsPickerOpen(true);
  };

  // Handle closing the color picker
  const handleClosePicker = () => {
    setIsPickerOpen(false);
  };

  // Handle color change from picker
  const handleColorChange = (color: string) => {
    onColorChange?.(color);
  };

  // Calculate picker placement
  useEffect(() => {
    if (isPickerOpen && swatchRef.current && placement === 'auto') {
      const swatchRect = swatchRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - swatchRect.bottom;
      const spaceAbove = swatchRect.top;
      
      // Picker is approximately 300px tall
      const pickerHeight = 300;
      
      if (spaceBelow >= pickerHeight || spaceBelow >= spaceAbove) {
        setPickerPlacement('bottom');
      } else {
        setPickerPlacement('top');
      }
    } else if (placement !== 'auto') {
      setPickerPlacement(placement);
    }
  }, [isPickerOpen, placement]);

  // Handle click outside to close picker
  useEffect(() => {
    if (!isPickerOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        pickerRef.current &&
        swatchRef.current &&
        !pickerRef.current.contains(event.target as Node) &&
        !swatchRef.current.contains(event.target as Node)
      ) {
        handleClosePicker();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isPickerOpen]);

  return (
    <div className={`relative ${className || ''}`}>
      <div ref={swatchRef}>
        <ColorSwatch
          {...swatchProps}
          value={value}
          onColorChange={onColorChange}
          onClear={onClear}
          onColorPickerOpen={handleOpenPicker}
          showBorder={showBorder}
        />
      </div>

      {isPickerOpen && (
        <div
          ref={pickerRef}
          className={`absolute left-0 ${
            pickerPlacement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
          style={{ zIndex }}
        >
          <ColorPicker
            value={value || '#ff00ee'}
            onChange={handleColorChange}
            isOpen={isPickerOpen}
            onClose={handleClosePicker}
          />
        </div>
      )}
    </div>
  );
};

export default ColorSwatchWithPicker;