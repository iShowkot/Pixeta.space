import React, { useState, useRef, useEffect } from 'react';
import svgPaths from "../../imports/svg-bjcparj4dp";
import { playHoverSound, playClickSound } from '../../utils/sounds';
import DropdownMenu from './DropdownMenu';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options?: (string | SelectOption)[];
  value?: string;
  onValueChange?: (value: string) => void;
  onChange?: (value: string) => void; // Backwards compatibility
  placeholder?: string;
  className?: string;
}

/**
 * Select Component - Exact Figma Replica
 * 
 * Three distinct states following exact Figma specifications:
 * - Idle: Gray background (#4d4d56), light text (#cdd0d5), 6px border-radius
 * - Hover: Gray background (#4d4d56), green text (#53bf5a), 6px border-radius  
 * - Active: Green background (#53bf5a), dark text (#192123), 99px border-radius, green shadow
 * 
 * Features:
 * - Exact state transitions matching Figma design
 * - Proper chevron icon with imported SVG paths
 * - Dropdown menu with green accent styling
 * - Hover states for all interactive elements
 */
export default function Select({ 
  options = ['Transparent', 'Fill with White', 'Checkboard Pattern'],
  value,
  onValueChange,
  onChange,
  placeholder = 'Transparent',
  className = "" 
}: SelectProps) {
  // Helper functions to handle both string and object option formats
  const getOptionLabel = (option: string | SelectOption): string => {
    return typeof option === 'string' ? option : option.label;
  };

  const getOptionValue = (option: string | SelectOption): string => {
    return typeof option === 'string' ? option : option.value;
  };

  // Initialize selected value - find matching option label for display
  const getInitialDisplayValue = () => {
    if (!value) return placeholder;
    
    const matchingOption = options.find(option => getOptionValue(option) === value);
    return matchingOption ? getOptionLabel(matchingOption) : value;
  };

  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedValue, setSelectedValue] = useState(getInitialDisplayValue());
  const selectRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Update selected value when value prop changes
  useEffect(() => {
    if (value !== undefined) {
      const matchingOption = options.find(option => getOptionValue(option) === value);
      setSelectedValue(matchingOption ? getOptionLabel(matchingOption) : value);
    }
  }, [value, options]);

  const handleSelectClick = () => {
    playClickSound();
    setIsOpen(!isOpen);
  };

  const handleOptionSelect = (option: string | SelectOption) => {
    playClickSound();
    const optionValue = getOptionValue(option);
    const optionLabel = getOptionLabel(option);
    setSelectedValue(optionLabel);
    setIsOpen(false);
    onValueChange?.(optionValue);
    onChange?.(optionValue); // Backwards compatibility
  };

  // Determine current state styling
  const getStateStyles = () => {
    if (isOpen) {
      // Active state - green background, dark text, full rounded, shadow
      return {
        backgroundColor: '#53bf5a',
        borderRadius: '99px',
        boxShadow: '0px 4px 34px 0px rgba(83,191,90,0.4)',
        textColor: '#192123',
        iconColor: '#192123'
      };
    } else if (isHovered) {
      // Hover state - gray background, green text, 6px rounded
      return {
        backgroundColor: '#4d4d56',
        borderRadius: '6px',
        boxShadow: 'none',
        textColor: '#53bf5a',
        iconColor: '#CDD0D5'
      };
    } else {
      // Idle state - gray background, light text, 6px rounded
      return {
        backgroundColor: '#4d4d56',
        borderRadius: '6px',
        boxShadow: 'none',
        textColor: '#cdd0d5',
        iconColor: '#CDD0D5'
      };
    }
  };

  const stateStyles = getStateStyles();

  return (
    <div ref={selectRef} className={`relative ${className}`}>
      {/* Main Select Button - Exact Figma States */}
      <button
        onClick={handleSelectClick}
        onMouseEnter={() => {
          playHoverSound();
          setIsHovered(true);
        }}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full transition-all duration-150 ease-out border-none outline-none cursor-pointer group"
        style={{
          backgroundColor: stateStyles.backgroundColor,
          borderRadius: stateStyles.borderRadius,
          boxShadow: stateStyles.boxShadow
        }}
        data-name="select"
      >
        <div className="flex flex-row items-center justify-center relative size-full">
          <div className="box-border content-stretch flex gap-[8px] items-center justify-between overflow-clip px-[24px] py-[6px] relative h-[32px] w-full">
            <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap">
              <p 
                className="leading-[18px] whitespace-pre"
                style={{ color: stateStyles.textColor }}
              >
                {selectedValue}
              </p>
            </div>
            <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
              <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <g id="Frame">
                    <path 
                      d={svgPaths.p2b0c3c00} 
                      fill={stateStyles.iconColor} 
                      id="Vector"
                      className={!isOpen ? 'group-hover:fill-[#53bf5a] transition-colors duration-150 ease-out' : ''}
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Dropdown Menu - positioned absolutely below the select */}
          {isOpen && (
            <div className="absolute top-full left-0 w-full mt-[4px] z-50">
              <DropdownMenu
                options={options.map(option => ({
                  label: getOptionLabel(option),
                  value: getOptionValue(option),
                  selected: getOptionValue(option) === value
                }))}
                onOptionSelect={(selectedValue) => handleOptionSelect(options.find(option => getOptionValue(option) === selectedValue)!)}
              />
            </div>
          )}
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute w-full z-50 bg-[#222328] border border-[#53bf5a] border-solid rounded-[16px] p-[8px]"
          style={{
            top: '36px',
            boxShadow: '0px 4px 36px 0px rgba(83,191,90,0.8), -24px 28px 28px 0px rgba(0,0,0,0.29)'
          }}
        >
          <div className="flex flex-col gap-[4px]">
            {options.map((option, index) => (
              <button
                key={getOptionValue(option)}
                onClick={() => handleOptionSelect(option)}
                onMouseEnter={playHoverSound}
                className="h-[32px] relative rounded-[12px] shrink-0 w-full bg-[#4d4d56] hover:bg-[#53bf5a] active:bg-[#3a3a40] transition-colors duration-150 ease-out cursor-pointer border-none outline-none group"
                data-name="button"
              >
                <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
                  <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
                    <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap group-hover:text-white transition-colors duration-150 ease-out">
                      <p className="leading-[18px] whitespace-pre">{getOptionLabel(option)}</p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}