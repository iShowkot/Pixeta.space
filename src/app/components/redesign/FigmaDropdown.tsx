import React, { useState, useRef, useEffect } from 'react';
import { IdleState, HoverState, ClickState } from './FigmaDropdownStates';
import { playHoverSound, playClickSound } from '../../utils/sounds';

interface DropdownOption {
  value: string;
  label: string;
}

interface FigmaDropdownProps {
  options: DropdownOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

function FigmaDropdown({ 
  options, 
  selectedValue, 
  onSelect, 
  disabled = false,
  className = ""
}: FigmaDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Get selected option label
  const selectedOption = options.find(option => option.value === selectedValue);
  const selectedLabel = selectedOption?.label || options[0]?.label || 'Select...';

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!disabled) {
      playClickSound();
      setIsOpen(!isOpen);
    }
  };

  const handleOptionSelect = (value: string) => {
    playClickSound();
    onSelect(value);
    setIsOpen(false);
  };

  const handleMouseEnter = () => {
    if (!disabled && !isOpen) {
      setIsHovered(true);
      playHoverSound();
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div ref={dropdownRef} className={`relative w-full h-[40px] ${className}`}>
      <div 
        className={`w-full h-full cursor-pointer transition-all duration-150 ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={handleToggle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Show appropriate state without text overlap */}
        {isOpen ? (
          <ClickState
            selectedText={selectedLabel}
            options={options}
            onOptionSelect={handleOptionSelect}
            onHoverOption={playHoverSound}
          />
        ) : isHovered ? (
          <HoverState text={selectedLabel} />
        ) : (
          <IdleState text={selectedLabel} />
        )}
      </div>
    </div>
  );
}

export default FigmaDropdown;