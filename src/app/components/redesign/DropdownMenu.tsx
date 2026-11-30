import React from 'react';

interface DropdownMenuOption {
  label: string;
  value: string;
  selected?: boolean;
}

interface DropdownMenuProps {
  /** Array of options to display in the dropdown */
  options: DropdownMenuOption[];
  /** Handler for when an option is selected */
  onOptionSelect?: (value: string) => void;
  /** Optional className for custom styling */
  className?: string;
}

/**
 * Dropdown Menu Component
 * 
 * Exact replica of Figma design with green accent border, shadow, and button options.
 * Features proper hover states and selection handling.
 * 
 * Features:
 * - Green accent border with shadow effect
 * - Individual button options with hover states
 * - Selected state highlighting
 * - Exact Figma dimensions and spacing
 * - Customizable options array
 */
export function DropdownMenu({
  options,
  onOptionSelect,
  className = ""
}: DropdownMenuProps) {
  return (
    <div className={`bg-[#222328] relative rounded-[16px] size-full ${className}`} data-name="dropdown-menu">
      <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_36px_0px_rgba(83,191,90,0.8),-24px_28px_28px_0px_rgba(0,0,0,0.29)]" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[4px] items-start p-[8px] relative w-full">
          {options.map((option, index) => (
            <button
              key={option.value}
              onClick={() => onOptionSelect?.(option.value)}
              className={`
                h-[32px] relative rounded-[12px] shrink-0 w-full cursor-pointer border-none outline-none transition-colors
                ${option.selected 
                  ? 'bg-[#53bf5a] text-white' 
                  : 'bg-[#4d4d56] hover:bg-[#5a5a62] active:bg-[#3a3a40]'
                }
              `}
              data-name="button"
            >
              <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
                <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
                  <div 
                    className={`
                      font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap
                      ${option.selected ? 'text-white' : 'text-[#cdd0d5]'}
                    `}
                  >
                    <p className="leading-[18px] whitespace-pre">{option.label}</p>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DropdownMenu;