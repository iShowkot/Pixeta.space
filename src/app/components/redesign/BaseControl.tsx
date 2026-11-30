import React from 'react';
import svgPaths from "../../imports/svg-8sx560pvms";

interface BaseControlProps {
  className?: string;
}

/**
 * BaseControl - Living Border Animation
 * 
 * Features a traveling gradient stroke that moves around the organic border
 * with pulsing glow effects to create a "living" appearance.
 * 
 * Uses exact Figma dimensions: 882x400 viewBox
 */
export default function BaseControl({ className = "" }: BaseControlProps) {
  return (
    <div className={`relative size-full ${className}`} data-name="base-control">
      <div className="absolute top-[calc(-0.13%+24px)] right-[-0.06%] bottom-[-0.13%] left-[-0.06%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 880 400">
          <defs>
            {/* Noise Filter for Texture */}
            <filter 
              colorInterpolationFilters="sRGB" 
              filterUnits="userSpaceOnUse" 
              height="399" 
              id="filter0_n_37_4763" 
              width="881" 
              x="0.500061" 
              y="0.5"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feTurbulence baseFrequency="1 1" numOctaves="3" result="noise" seed="8612" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect1_noise_37_4763">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>

            {/* Traveling Gradient - Animates around the border */}
            <linearGradient 
              gradientUnits="userSpaceOnUse" 
              id="paint0_linear_37_4763" 
              x1="697.792" 
              x2="702.777" 
              y1="1" 
              y2="267.249"
            >
              <stop stopColor="#4DFF4C" stopOpacity="0.3">
                <animate 
                  attributeName="stop-opacity" 
                  values="0.3;1;0.3" 
                  dur="3s" 
                  repeatCount="indefinite" 
                />
              </stop>
              <stop offset="1" stopColor="#213E20" stopOpacity="0.8">
                <animate 
                  attributeName="stop-opacity" 
                  values="0.8;0.4;0.8" 
                  dur="3s" 
                  repeatCount="indefinite" 
                />
              </stop>
              
              {/* Gradient position animation */}
              <animate 
                attributeName="x1" 
                values="697.792;100;697.792" 
                dur="8s" 
                repeatCount="indefinite" 
              />
              <animate 
                attributeName="y1" 
                values="1;200;1" 
                dur="8s" 
                repeatCount="indefinite" 
              />
              <animate 
                attributeName="x2" 
                values="702.777;105;702.777" 
                dur="8s" 
                repeatCount="indefinite" 
              />
              <animate 
                attributeName="y2" 
                values="267.249;267.249;400;267.249" 
                dur="8s" 
                repeatCount="indefinite" 
              />
            </linearGradient>

            {/* Glow Effect Filter */}
            <filter id="glow_filter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/> 
              </feMerge>
            </filter>

            {/* Pulsing Glow Filter */}
            <filter id="pulse_glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="coloredBlur">
                <animate 
                  attributeName="stdDeviation" 
                  values="6;12;6" 
                  dur="2s" 
                  repeatCount="indefinite" 
                />
              </feGaussianBlur>
              <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/> 
              </feMerge>
            </filter>
          </defs>

          <g id="base-control">
            <g filter="url(#filter0_n_37_4763)" id="base-control_2">
              {/* Fill Path - Dark organic shape */}
              <path 
                d={svgPaths.p9fedb00} 
                fill="var(--fill-0, #192123)" 
              />
              
              {/* Main Stroke Path - Traveling gradient */}
              <path 
                d={svgPaths.p2170d5a0} 
                stroke="url(#paint0_linear_37_4763)" 
                strokeLinecap="round"
                strokeWidth="1"
                fill="none"
                filter="url(#glow_filter)"
                className="base-control-border-glow"
              />
              
              {/* Accent Glow Path - Pulsing effect */}
              <path 
                d={svgPaths.p2170d5a0} 
                stroke="#4DFF4C" 
                strokeLinecap="round"
                strokeWidth="0.5"
                fill="none"
                opacity="0.6"
                filter="url(#pulse_glow)"
                className="base-control-pulse-glow"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* CSS Animation Styles */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes borderGlow {
            0%, 100% { 
              filter: url(#glow_filter) drop-shadow(0 0 5px #4DFF4C33);
            }
            50% { 
              filter: url(#glow_filter) drop-shadow(0 0 15px #4DFF4C66);
            }
          }
          
          @keyframes pulseGlow {
            0% { 
              opacity: 0.3;
              stroke-width: 0.5px;
            }
            100% { 
              opacity: 0.8;
              stroke-width: 1px;
            }
          }

          .base-control-pulse-glow {
            animation: pulseGlow 3s ease-in-out infinite alternate;
          }

          .base-control-border-glow {
            animation: borderGlow 4s ease-in-out infinite;
          }
        `
      }} />
    </div>
  );
}