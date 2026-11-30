import React from 'react';
import svgPaths from "../../imports/svg-051hfg6op8";
import logoSvgPaths from "../../imports/svg-r5pppxwtsa";

// New ControlBody Organism - Complete redesign based on Figma unified design
function Layer1() {
  return (
    <div className="absolute h-[398px] left-[200px] top-[194px] w-[880px]" data-name="layer-1">
      <div className="absolute inset-[-0.13%_-0.06%_-24%_-11.36%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 981 495">
          <g id="layer-1">
            <g filter="url(#filter0_f_39_992)" id="glow-1">
              <path d={svgPaths.p6772000} fill="url(#paint0_linear_39_992)" />
            </g>
            <g id="base-control">
              <g filter="url(#filter1_n_39_992)" id="base-control_2">
                <path d={svgPaths.p38826000} fill="var(--fill-0, #192123)" />
                <path d={svgPaths.pdd59880} stroke="url(#paint1_linear_39_992)" strokeLinecap="round" />
              </g>
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="239.5" id="filter0_f_39_992" width="504" x="-1.7266e-06" y="255">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_39_992" stdDeviation="50" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="399" id="filter1_n_39_992" width="881" x="99.5001" y="0.5">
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
              <feMerge result="effect1_noise_39_992">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_39_992" x1="252" x2="252" y1="355" y2="391">
              <stop stopColor="#57DC5C" />
              <stop offset="1" stopColor="#306932" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_39_992" x1="796.792" x2="801.777" y1="1" y2="267.249">
              <stop stopColor="#4DFF4C" />
              <stop offset="1" stopColor="#213E20" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute h-[434.67px] left-[200px] top-[203.33px] w-[850px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 850 435">
        <g id="Group 1">
          <path d={svgPaths.p3b184100} fill="var(--fill-0, #1A1D22)" id="shape" />
          <path d={svgPaths.p1b975100} fill="var(--fill-0, #53BF5A)" id="Rectangle 15" />
          <path d={svgPaths.p31ab1500} fill="var(--fill-0, #2B363C)" id="Union" />
          <path d={svgPaths.p383f5600} fill="var(--fill-0, #282D2E)" id="Union_2" />
          <path d={svgPaths.p268ce280} fill="var(--fill-0, #141414)" id="Union_3" />
          <path d={svgPaths.p21c45780} fill="url(#paint0_linear_39_997)" id="Union_4" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_39_997" x1="310" x2="558" y1="405.67" y2="405.67">
            <stop stopColor="#55DB54" />
            <stop offset="1" stopColor="#00070D" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function IconAndNameContainer() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative rounded-[10px] size-full" data-name="Icon and Name Container">
      <div className="relative shrink-0 size-[13px]" data-name="pixeta-space">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
          <path d={logoSvgPaths.p3fb04e00} fill="var(--fill-0, white)" id="pixeta-space" />
        </svg>
      </div>
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-nowrap whitespace-pre">Pixeta</p>
    </div>
  );
}

function Rect() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0 w-[108px]" data-name="rect">
      <div className="bg-[#070c0d] h-[4px] rounded-[10px] shrink-0 w-full" data-name="Line" />
      <div className="bg-[#070c0d] h-[4px] rounded-[10px] shrink-0 w-full" data-name="Line" />
      <div className="bg-[#070c0d] h-[4px] rounded-[10px] shrink-0 w-full" data-name="Line" />
      <IconAndNameContainer />
      <div className="bg-[#070c0d] h-[4px] rounded-[10px] shrink-0 w-full" data-name="Line" />
      <div className="bg-[#070c0d] h-[4px] rounded-[10px] shrink-0 w-full" data-name="Line" />
      <div className="bg-[#070c0d] h-[4px] rounded-[10px] shrink-0 w-full" data-name="Line" />
    </div>
  );
}

function Frame38() {
  return (
    <div className="h-[26px] relative shrink-0 w-[102.308px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103 26">
        <g id="Frame 38">
          <g id="Version Number">
            <path d={svgPaths.p2c624080} fill="var(--fill-0, #43434C)" />
            <path d={svgPaths.p2a5f5cc0} fill="var(--fill-0, #43434C)" />
            <path d={svgPaths.p2b54f380} fill="var(--fill-0, #43434C)" />
            <path d={svgPaths.p5e89700} fill="var(--fill-0, #43434C)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function AppInfo() {
  return (
    <div className="absolute box-border content-stretch flex gap-[30px] h-[82px] items-center left-[200px] pl-[16px] pr-[32px] py-0 top-[556px]" data-name="app-info">
      <Rect />
      <Frame38 />
    </div>
  );
}

function Layer2() {
  return (
    <div className="absolute contents left-[200px] top-[203.33px]" data-name="layer-2">
      <div className="absolute h-[20px] left-[210.17px] top-[516.87px] w-[19.66px]" data-name="white-glow-2">
        <div className="absolute inset-[1.8%_-222.04%_-415%_-20.35%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 68 103">
            <g filter="url(#filter0_d_37_5065)" id="white-glow-2">
              <path d={svgPaths.p3233ae80} fill="var(--fill-0, white)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="102.64" id="filter0_d_37_5065" width="67.3143" x="3.00061e-06" y="0.360447">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dx="20" dy="59" />
                <feGaussianBlur stdDeviation="12" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_37_5065" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_37_5065" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <Group1 />
      <div className="absolute flex h-[56.24px] items-center justify-center left-[1047.01px] top-[518.49px] w-[32.763px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[56.24px] relative w-[32.763px]" data-name="white-glow-1">
            <div className="absolute inset-[-83.54%_-158.71%_-138.69%_-231.97%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 161 182">
                <g filter="url(#filter0_d_37_5078)" id="white-glow-1">
                  <path d={svgPaths.p18d34200} fill="var(--fill-0, white)" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="181.223" id="filter0_d_37_5078" width="160.763" x="5.26842e-05" y="0.0167291">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dx="-12" dy="14" />
                    <feGaussianBlur stdDeviation="32" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.8 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_37_5078" />
                    <feBlend in="SourceGraphic" in2="effect1_dropShadow_37_5078" mode="normal" result="shape" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <AppInfo />
    </div>
  );
}

function Layer3() {
  return (
    <div className="absolute h-[198.426px] left-[667px] top-[317.58px] w-[84.65px]" data-name="layer-3">
      <div className="absolute inset-[-50.4%_-118.13%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 285 399">
          <g id="layer-3">
            <g filter="url(#filter0_f_37_5058)" id="glow-2">
              <path d={svgPaths.p21130f80} fill="url(#paint0_linear_37_5058)" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="398.426" id="filter0_f_37_5058" width="284.65" x="0" y="-0.000165267">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_37_5058" stdDeviation="50" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_37_5058" x1="139" x2="103.456" y1="197.424" y2="197.424">
              <stop stopColor="#57DC5C" />
              <stop offset="1" stopColor="#306932" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="absolute contents left-[200px] top-[194px]" data-name="body">
      <Layer1 />
      <Layer2 />
      <Layer3 />
    </div>
  );
}

export default function ControlBody() {
  return (
    <div className="absolute contents left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="system">
      <Body />
    </div>
  );
}