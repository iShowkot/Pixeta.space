import React, { useState, useRef, useEffect, useCallback } from 'react';

// Color conversion utilities
const hexToHsv = (hex: string): { h: number; s: number; v: number } => {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const diff = max - min;

  let h = 0;
  if (diff !== 0) {
    switch (max) {
      case r: h = ((g - b) / diff) % 6; break;
      case g: h = (b - r) / diff + 2; break;
      case b: h = (r - g) / diff + 4; break;
    }
  }
  h = Math.round(h * 60);
  if (h < 0) h += 360;

  const s = max === 0 ? 0 : diff / max;
  const v = max;

  return { h, s: s * 100, v: v * 100 };
};

const hsvToHex = (h: number, s: number, v: number): string => {
  s /= 100;
  v /= 100;

  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;

  let r = 0, g = 0, b = 0;
  if (h >= 0 && h < 60) { r = c; g = x; b = 0; }
  else if (h >= 60 && h < 120) { r = x; g = c; b = 0; }
  else if (h >= 120 && h < 180) { r = 0; g = c; b = x; }
  else if (h >= 180 && h < 240) { r = 0; g = x; b = c; }
  else if (h >= 240 && h < 300) { r = x; g = 0; b = c; }
  else if (h >= 300 && h < 360) { r = c; g = 0; b = x; }

  r = Math.round((r + m) * 255);
  g = Math.round((g + m) * 255);
  b = Math.round((b + m) * 255);

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
};

const isValidHex = (hex: string): boolean => {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
};

// Color picker component props
export interface ColorPickerProps {
  /** Initial color value */
  value?: string;
  /** Callback when color changes */
  onChange?: (color: string) => void;
  /** Whether the picker is open */
  isOpen?: boolean;
  /** Callback when picker should close */
  onClose?: () => void;
  /** Additional CSS classes */
  className?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  value = '#ff00ee',
  onChange,
  isOpen = false,
  onClose,
  className = ''
}) => {
  const [hexInput, setHexInput] = useState(value);
  const [hsv, setHsv] = useState(() => hexToHsv(value));
  const [isDragging, setIsDragging] = useState<'saturation' | 'hue' | null>(null);

  const saturationRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);

  // Update internal state when value prop changes
  useEffect(() => {
    if (value && isValidHex(value)) {
      setHexInput(value);
      setHsv(hexToHsv(value));
    }
  }, [value]);

  // Handle color change and emit to parent
  const handleColorChange = useCallback((newHsv: { h: number; s: number; v: number }) => {
    setHsv(newHsv);
    const newHex = hsvToHex(newHsv.h, newHsv.s, newHsv.v);
    setHexInput(newHex);
    onChange?.(newHex);
  }, [onChange]);

  // Handle saturation/value picker
  const handleSaturationMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging('saturation');
    handleSaturationMove(e);
  };

  const handleSaturationMove = (e: React.MouseEvent | MouseEvent) => {
    if (!saturationRef.current) return;
    
    const rect = saturationRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    
    const s = (x / rect.width) * 100;
    const v = ((rect.height - y) / rect.height) * 100;
    
    handleColorChange({ ...hsv, s, v });
  };

  // Handle hue slider
  const handleHueMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging('hue');
    handleHueMove(e);
  };

  const handleHueMove = (e: React.MouseEvent | MouseEvent) => {
    if (!hueRef.current) return;
    
    const rect = hueRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const h = (x / rect.width) * 360;
    
    handleColorChange({ ...hsv, h });
  };

  // Handle hex input
  const handleHexInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHex = e.target.value;
    setHexInput(newHex);
    
    if (isValidHex(newHex)) {
      const newHsv = hexToHsv(newHex);
      setHsv(newHsv);
      onChange?.(newHex);
    }
  };

  // Mouse event handlers
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging === 'saturation') {
        handleSaturationMove(e);
      } else if (isDragging === 'hue') {
        handleHueMove(e);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(null);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, hsv, handleColorChange]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose?.();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentColor = hsvToHex(hsv.h, hsv.s, hsv.v);

  return (
    <div className={`bg-white border border-gray-300 rounded-lg shadow-lg p-4 w-64 ${className}`}>
      {/* Color preview */}
      <div className="mb-4">
        <div 
          className="w-full h-8 rounded border border-gray-300 mb-2"
          style={{ backgroundColor: currentColor }}
        />
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={hexInput}
            onChange={handleHexInputChange}
            className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded font-mono"
            placeholder="#000000"
          />
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Saturation/Value picker */}
      <div className="mb-4">
        <div
          ref={saturationRef}
          className="relative w-full h-32 rounded cursor-crosshair"
          style={{
            background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${hsv.h}, 100%, 50%))`
          }}
          onMouseDown={handleSaturationMouseDown}
        >
          {/* Saturation/Value indicator */}
          <div
            className="absolute w-3 h-3 border-2 border-white rounded-full shadow-sm pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${hsv.s}%`,
              top: `${100 - hsv.v}%`,
              backgroundColor: currentColor
            }}
          />
        </div>
      </div>

      {/* Hue slider */}
      <div className="mb-4">
        <div
          ref={hueRef}
          className="relative w-full h-4 rounded cursor-pointer"
          style={{
            background: 'linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)'
          }}
          onMouseDown={handleHueMouseDown}
        >
          {/* Hue indicator */}
          <div
            className="absolute w-4 h-4 border-2 border-white rounded-full shadow-sm pointer-events-none transform -translate-x-1/2"
            style={{
              left: `${(hsv.h / 360) * 100}%`,
              backgroundColor: `hsl(${hsv.h}, 100%, 50%)`
            }}
          />
        </div>
      </div>

      {/* Preset colors */}
      <div className="grid grid-cols-8 gap-1 mb-2">
        {[
          '#ff0000', '#ff8000', '#ffff00', '#80ff00',
          '#00ff00', '#00ff80', '#00ffff', '#0080ff',
          '#0000ff', '#8000ff', '#ff00ff', '#ff0080',
          '#ffffff', '#cccccc', '#999999', '#666666',
          '#333333', '#000000', '#ff6b35', '#4ecdc4'
        ].map((color) => (
          <button
            key={color}
            className="w-6 h-6 rounded border border-gray-300 hover:border-gray-400 transition-colors"
            style={{ backgroundColor: color }}
            onClick={() => {
              const newHsv = hexToHsv(color);
              handleColorChange(newHsv);
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default ColorPicker;