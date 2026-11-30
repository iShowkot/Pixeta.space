import React, { useState } from 'react';
import { playHoverSound, playClickSound } from '../../utils/sounds';
import svgTriangleIdlePaths from "../../imports/svg-rqbs7csn8s";
import svgTriangleHoverPaths from "../../imports/svg-upz4lm7zo3";
import svgTriangleSelectedPaths from "../../imports/svg-luljcfvcfq";
import svgHexagonIdlePaths from "../../imports/svg-n00cqttjdy";
import svgHexagonHoverPaths from "../../imports/svg-4k15kqtmpk";
import svgHexagonSelectedPaths from "../../imports/svg-hpj5nipyho";
import svgStarIdlePaths from "../../imports/svg-n8wu2glzhg";
import svgStarHoverPaths from "../../imports/svg-nns70etotx";
import svgStarSelectedPaths from "../../imports/svg-w13eblrtko";

// Radio button types and states
export type RadioButtonType = 'square' | 'circle' | 'triangle' | 'hexagon' | 'star';
export type RadioButtonState = 'idle' | 'hover' | 'selected';

interface RadioButtonProps {
  type?: RadioButtonType;
  value: string;
  name: string;
  checked?: boolean;
  onChange?: (value: string) => void;
  className?: string;
  disabled?: boolean;
}

export default function RadioButton({ 
  type = 'square', 
  value, 
  name, 
  checked = false, 
  onChange, 
  className = "",
  disabled = false 
}: RadioButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleChange = () => {
    if (!disabled && onChange) {
      playClickSound();
      onChange(value);
    }
  };

  const getCurrentState = (): RadioButtonState => {
    if (checked) return 'selected';
    if (isHovered && !disabled) return 'hover';
    return 'idle';
  };

  const currentState = getCurrentState();

  // Style configurations for each state
  const getContainerStyles = () => {
    switch (currentState) {
      case 'hover':
        return 'shadow-[0px_0px_21.333px_0px_rgba(83,191,90,0.4)]';
      default:
        return '';
    }
  };

  const getInnerStyles = () => {
    const baseStyles = {
      idle: 'bg-[#222328] inset-[8.333%]', // Surface color for idle state
      hover: 'bg-[#192123] left-1/2 size-[26.667px] top-1/2 translate-x-[-50%] translate-y-[-50%]',
      selected: 'bg-[#108317] inset-[8.333%]'
    };

    const roundingStyles = {
      square: {
        idle: '',
        hover: '',
        selected: ''
      },
      circle: {
        idle: 'rounded-[1110px]',
        hover: 'rounded-[165px]',
        selected: 'rounded-[1110px]'
      }
    };

    const baseStyle = baseStyles[currentState] || baseStyles.idle;
    const roundingStyle = roundingStyles[type][currentState] || '';
    
    return `${baseStyle} ${roundingStyle}`.trim();
  };

  const getBorderStyles = () => {
    const baseBorderStyles = {
      hover: type === 'circle' 
        ? 'border-[#53bf5a] border-[1.111px] border-solid shadow-[0px_6.667px_56.667px_0px_rgba(83,191,90,0.4)]'
        : 'border-[#55db54] border-[1.333px] border-solid shadow-[0px_6.667px_56.667px_0px_rgba(83,191,90,0.4)]',
      selected: 'border-2 border-[#53bf5a] border-solid shadow-[0px_2.667px_18.667px_0px_rgba(83,191,90,0.42)]'
    };

    const roundingStyles = {
      square: { hover: '', selected: '' },
      circle: { hover: 'rounded-[165px]', selected: 'rounded-[1110px]' }
    };

    const baseStyle = baseBorderStyles[currentState] || '';
    const roundingStyle = roundingStyles[type][currentState] || '';
    
    return `${baseStyle} ${roundingStyle}`.trim();
  };

  // SVG-based rendering function for triangle and hexagon
  const renderSVGShape = () => {
    if (type === 'triangle') {
      switch (currentState) {
        case 'idle':
          return (
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <g>
                  <path d={svgTriangleIdlePaths.p32b04ea0} fill="#222328" />
                </g>
              </svg>
            </div>
          );
        
        case 'hover':
          return (
            <div className="relative size-full">
              <div className="absolute inset-[-60.42%_-66.07%_-56.25%_-62.5%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74 70">
                  <g filter="url(#filter0_d_triangle_hover)">
                    <path 
                      d={svgTriangleHoverPaths.p11153380} 
                      fill="#192123" 
                      stroke="#53BF5A" 
                      strokeWidth="1.26984" 
                    />
                  </g>
                  <defs>
                    <filter 
                      colorInterpolationFilters="sRGB" 
                      filterUnits="userSpaceOnUse" 
                      height="74.6667" 
                      id="filter0_d_triangle_hover" 
                      width="74.6667" 
                      x="-1.33333" 
                      y="-1.33333"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset />
                      <feGaussianBlur stdDeviation="10.6667" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.32549 0 0 0 0 0.74902 0 0 0 0 0.352941 0 0 0 0.4 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_triangle_hover" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_triangle_hover" mode="normal" result="shape" />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          );
        
        case 'selected':
          return (
            <div className="relative size-full">
              <div className="absolute inset-[-43.75%_-57.74%_-56.25%_-54.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 69 64">
                  <g>
                    <g filter="url(#filter0_d_triangle_selected)">
                      <path d={svgTriangleSelectedPaths.p3dd5fd00} fill="#108317" />
                      <path d={svgTriangleSelectedPaths.p13409e80} stroke="#53BF5A" strokeWidth="2" />
                    </g>
                  </g>
                  <defs>
                    <filter 
                      colorInterpolationFilters="sRGB" 
                      filterUnits="userSpaceOnUse" 
                      height="64" 
                      id="filter0_d_triangle_selected" 
                      width="67.8095" 
                      x="0.666665" 
                      y="-1.19209e-06"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="2.66667" />
                      <feGaussianBlur stdDeviation="9.33333" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.32549 0 0 0 0 0.74902 0 0 0 0 0.352941 0 0 0 0.42 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_triangle_selected" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_triangle_selected" mode="normal" result="shape" />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          );
        
        default:
          return (
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <g>
                  <path d={svgTriangleIdlePaths.p32b04ea0} fill="#222328" />
                </g>
              </svg>
            </div>
          );
      }
    }

    if (type === 'hexagon') {
      switch (currentState) {
        case 'idle':
          return (
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <g>
                  <path d={svgHexagonIdlePaths.p1b298c40} fill="#222328" />
                </g>
              </svg>
            </div>
          );
        
        case 'hover':
          return (
            <div className="relative size-full">
              <div className="absolute inset-[-58.33%_-52.75%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66 70">
                  <g filter="url(#filter0_d_hexagon_hover)">
                    <path 
                      d={svgHexagonHoverPaths.pf661600} 
                      fill="#192123" 
                      stroke="#53BF5A" 
                      strokeWidth="1.11111" 
                    />
                  </g>
                  <defs>
                    <filter 
                      colorInterpolationFilters="sRGB" 
                      filterUnits="userSpaceOnUse" 
                      height="74.6667" 
                      id="filter0_d_hexagon_hover" 
                      width="74.6667" 
                      x="-4.33333" 
                      y="-2.33333"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset />
                      <feGaussianBlur stdDeviation="10.6667" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.32549 0 0 0 0 0.74902 0 0 0 0 0.352941 0 0 0 0.4 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_hexagon_hover" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_hexagon_hover" mode="normal" result="shape" />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          );
        
        case 'selected':
          return (
            <div className="relative size-full">
              <div className="absolute inset-[-41.67%_-44.42%_-58.33%_-44.42%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 62 65">
                  <g>
                    <g filter="url(#filter0_d_hexagon_selected)">
                      <path d={svgHexagonSelectedPaths.p25883c40} fill="#108317" />
                      <path d={svgHexagonSelectedPaths.p1cec5780} stroke="#53BF5A" strokeWidth="2" />
                    </g>
                  </g>
                  <defs>
                    <filter 
                      colorInterpolationFilters="sRGB" 
                      filterUnits="userSpaceOnUse" 
                      height="64" 
                      id="filter0_d_hexagon_selected" 
                      width="60.4273" 
                      x="0.786327" 
                      y="0.666666"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="2.66667" />
                      <feGaussianBlur stdDeviation="9.33333" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.32549 0 0 0 0 0.74902 0 0 0 0 0.352941 0 0 0 0.42 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_hexagon_selected" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_hexagon_selected" mode="normal" result="shape" />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          );
        
        default:
          return (
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <g>
                  <path d={svgHexagonIdlePaths.p1b298c40} fill="#222328" />
                </g>
              </svg>
            </div>
          );
      }
    }

    if (type === 'star') {
      switch (currentState) {
        case 'idle':
          return (
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <g>
                  <path d={svgStarIdlePaths.p1df93f80} fill="#222328" />
                </g>
              </svg>
            </div>
          );
        
        case 'hover':
          return (
            <div className="relative size-full">
              <div className="absolute inset-[-62.5%_-63.83%_-59.28%_-62.5%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 73 71">
                  <g filter="url(#filter0_d_star_hover)">
                    <path 
                      d={svgStarHoverPaths.p242fe2c0} 
                      fill="#192123" 
                      stroke="#53BF5A" 
                      strokeWidth="1.56453" 
                    />
                  </g>
                  <defs>
                    <filter 
                      colorInterpolationFilters="sRGB" 
                      filterUnits="userSpaceOnUse" 
                      height="74.6667" 
                      id="filter0_d_star_hover" 
                      width="74.6667" 
                      x="-1.33333" 
                      y="-1.33333"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset />
                      <feGaussianBlur stdDeviation="10.6667" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.32549 0 0 0 0 0.74902 0 0 0 0 0.352941 0 0 0 0.4 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_star_hover" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_star_hover" mode="normal" result="shape" />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          );
        
        case 'selected':
          return (
            <div className="relative size-full">
              <div className="absolute inset-[-45.83%_-55.5%_-59.28%_-54.17%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 68 66">
                  <g>
                    <g filter="url(#filter0_d_star_selected)">
                      <path d={svgStarSelectedPaths.p308f4000} fill="#108317" />
                      <path d={svgStarSelectedPaths.p2b1b6bf0} stroke="#53BF5A" strokeWidth="2" />
                    </g>
                  </g>
                  <defs>
                    <filter 
                      colorInterpolationFilters="sRGB" 
                      filterUnits="userSpaceOnUse" 
                      height="65.636" 
                      id="filter0_d_star_selected" 
                      width="67.0925" 
                      x="0.666665" 
                      y="0.333332"
                    >
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                      <feOffset dy="2.66667" />
                      <feGaussianBlur stdDeviation="9.33333" />
                      <feComposite in2="hardAlpha" operator="out" />
                      <feColorMatrix type="matrix" values="0 0 0 0 0.32549 0 0 0 0 0.74902 0 0 0 0 0.352941 0 0 0 0.42 0" />
                      <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_star_selected" />
                      <feBlend in="SourceGraphic" in2="effect1_dropShadow_star_selected" mode="normal" result="shape" />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          );
        
        default:
          return (
            <div className="relative size-full">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                <g>
                  <path d={svgStarIdlePaths.p1df93f80} fill="#222328" />
                </g>
              </svg>
            </div>
          );
      }
    }

    return null;
  };

  // Triangle, Hexagon, and Star use SVG rendering, square/circle use CSS
  if (type === 'triangle' || type === 'hexagon' || type === 'star') {
    return (
      <label 
        className={`relative size-full cursor-pointer ${disabled ? 'cursor-not-allowed opacity-50' : ''} ${className}`}
        data-name="shape-selection"
        onMouseEnter={() => {
          if (!disabled) {
            playHoverSound();
            setIsHovered(true);
          }
        }}
        onMouseLeave={() => setIsHovered(false)}
      >
        <input
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
        />
        
        {renderSVGShape()}
      </label>
    );
  }

  // Square and Circle rendering (existing logic)
  const shouldShowBorder = currentState === 'hover' || currentState === 'selected';

  return (
    <label 
      className={`relative size-full cursor-pointer ${disabled ? 'cursor-not-allowed opacity-50' : ''} ${className}`}
      data-name="shape-selection"
      onMouseEnter={() => {
        if (!disabled) {
          playHoverSound();
          setIsHovered(true);
        }
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className="sr-only"
      />
      
      <div className={`relative size-full ${getContainerStyles()}`}>
        <div className={`absolute ${getInnerStyles()}`} data-name={currentState}>
          {shouldShowBorder && (
            <div 
              aria-hidden="true" 
              className={`absolute inset-0 pointer-events-none ${getBorderStyles()}`} 
            />
          )}
        </div>
      </div>
    </label>
  );
}

// Utility component for radio button groups
interface RadioButtonGroupProps {
  name: string;
  value?: string;
  options: Array<{
    value: string;
    label?: string;
  }>;
  onChange?: (value: string) => void;
  type?: RadioButtonType;
  className?: string;
  disabled?: boolean;
}

export function RadioButtonGroup({ 
  name, 
  value: controlledValue, 
  options, 
  onChange, 
  type = 'square',
  className = "",
  disabled = false 
}: RadioButtonGroupProps) {
  // Internal state for uncontrolled usage
  const [internalValue, setInternalValue] = useState<string>('');
  
  // Use controlled value if provided, otherwise use internal state
  const currentValue = controlledValue !== undefined ? controlledValue : internalValue;
  
  const handleChange = (newValue: string) => {
    // Update internal state if uncontrolled
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    // Call external onChange if provided
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <div className={`flex space-x-3 ${className}`} role="radiogroup">
      {options.map((option) => (
        <div key={option.value} className="flex flex-col items-center space-y-2">
          <div className="w-8 h-8">
            <RadioButton
              type={type}
              name={name}
              value={option.value}
              checked={currentValue === option.value}
              onChange={handleChange}
              disabled={disabled}
            />
          </div>
          {option.label && (
            <span className="text-xs text-muted-foreground">{option.label}</span>
          )}
        </div>
      ))}
    </div>
  );
}

// Export types for external use
export type { RadioButtonProps, RadioButtonGroupProps };