import React from 'react';
import svgPaths8qgsulshtb from "../../imports/svg-8qgsulshtb";
import svgPaths4gop6ii0n from "../../imports/svg-p4gop6ii0n";
import svgPaths8oikfyk31j from "../../imports/svg-8oikfyk31j";

interface DropdownStateProps {
  text: string;
  className?: string;
}

// Idle State - Gray background, gray text, gray icon
export function IdleState({ text, className = "" }: DropdownStateProps) {
  function Frame() {
    return (
      <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g id="Frame">
            <path d={svgPaths8qgsulshtb.p2b0c3c00} fill="var(--fill-0, #CDD0D5)" id="Vector" />
          </g>
        </svg>
      </div>
    );
  }

  function Icons() {
    return (
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
        <Frame />
      </div>
    );
  }

  return (
    <div className={`bg-[#4d4d56] relative rounded-[6px] size-full ${className}`} data-name="idle">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] relative size-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre overflow-hidden text-ellipsis">
            {text}
          </p>
          <Icons />
        </div>
      </div>
    </div>
  );
}

// Hover State - Gray background, GREEN text, GREEN icon
export function HoverState({ text, className = "" }: DropdownStateProps) {
  function Frame() {
    return (
      <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g id="Frame">
            <path d={svgPaths4gop6ii0n.p2b0c3c00} fill="var(--fill-0, #53BF5A)" id="Vector" />
          </g>
        </svg>
      </div>
    );
  }

  function Icons() {
    return (
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
        <Frame />
      </div>
    );
  }

  return (
    <div className={`bg-[#4d4d56] relative rounded-[6px] size-full ${className}`} data-name="hover">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] relative size-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#53bf5a] text-[12px] text-nowrap whitespace-pre overflow-hidden text-ellipsis">
            {text}
          </p>
          <Icons />
        </div>
      </div>
    </div>
  );
}

// Click State - Uses the full dropdown from the Click component with dynamic options
interface ClickStateProps {
  selectedText: string;
  options: Array<{value: string, label: string}>;
  onOptionSelect: (value: string) => void;
  onHoverOption?: () => void;
  className?: string;
}

export function ClickState({ selectedText, options, onOptionSelect, onHoverOption, className = "" }: ClickStateProps) {
  function DropdownIcon() {
    return (
      <div className="overflow-clip relative shrink-0 size-[16px]">
        <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <g>
              <path d={svgPaths8oikfyk31j.p2b0c3c00} fill="#192123" />
            </g>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative size-full ${className}`}>
      {/* Green trigger button */}
      <div className="absolute bg-[#53bf5a] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center left-0 overflow-clip px-[24px] py-[6px] rounded-[99px] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)] top-0 w-full">
        <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#192123] text-[12px] text-nowrap whitespace-pre overflow-hidden text-ellipsis">
          {selectedText}
        </p>
        <DropdownIcon />
      </div>
      
      {/* Dropdown menu */}
      <div className="absolute bg-[#222328] box-border content-stretch flex flex-col gap-[4px] items-start left-0 p-[8px] rounded-[16px] top-[32px] w-full z-50">
        <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_36px_0px_rgba(83,191,90,0.8),-24px_28px_28px_0px_rgba(0,0,0,0.29)]" />
        
        {options.map((option) => (
          <div
            key={option.value}
            className="bg-[#4d4d56] h-[32px] relative rounded-[12px] shrink-0 w-full cursor-pointer hover:bg-[#5a5a62] transition-colors duration-150"
            onClick={(e) => {
              e.stopPropagation();
              onOptionSelect(option.value);
            }}
            onMouseEnter={onHoverOption}
          >
            <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
              <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
                <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre overflow-hidden text-ellipsis">
                  {option.label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}