import svgPaths from "./svg-nhmaverpis";
import imgSpaceVisual from "figma:asset/ea4a8b0f180a9dd1842a7ba060371c9e259ac5f1.png";
import imgStars from "figma:asset/092596613e4945e38cfb640d5ed6b8184159d194.png";

function SpaceVisual() {
  return (
    <div className="absolute h-[832px] left-0 top-0 w-[1280px]" data-name="space-visual">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-white inset-0" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgSpaceVisual} />
      </div>
    </div>
  );
}

function Space() {
  return (
    <div className="absolute contents left-[-129px] top-[-97px]" data-name="space">
      <div className="absolute inset-[-11.66%_-10.08%_-11.54%_-10.08%] mix-blend-luminosity opacity-[0.33]" data-name="stars">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgStars} />
      </div>
      <SpaceVisual />
    </div>
  );
}

function Stars() {
  return (
    <div className="h-[1400px] relative w-[30px]" data-name="Stars">
      <div className="absolute bottom-0 left-[-22.7%] right-[-23.27%] top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 1400">
          <g id="Stars">
            <g filter="url(#filter0_f_80_1585)" id="falling-star">
              <path d={svgPaths.p34d93480} fill="url(#paint0_linear_80_1585)" />
            </g>
            <g filter="url(#filter1_f_80_1585)" id="falling-star_2">
              <path d={svgPaths.p506df00} fill="url(#paint1_linear_80_1585)" />
            </g>
            <g filter="url(#filter2_f_80_1585)" id="falling-star_3">
              <path d={svgPaths.p11c70700} fill="url(#paint2_linear_80_1585)" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="155.67" id="filter0_f_80_1585" width="33.7426" x="9.36746" y="23.7424">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1585" stdDeviation="6.22974" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="155.67" id="filter1_f_80_1585" width="33.7426" x="0.191404" y="12.8447">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1585" stdDeviation="6.22974" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="155.67" id="filter2_f_80_1585" width="33.7426" x="10.2399" y="1.68429">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1585" stdDeviation="6.22974" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_80_1585" x1="29.016" x2="32.828" y1="166.544" y2="129.932">
              <stop stopColor="#F5FFFE" />
              <stop offset="1" stopColor="#ADA8D1" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_80_1585" x1="19.8399" x2="23.6519" y1="155.646" y2="119.034">
              <stop stopColor="#F5FFFE" />
              <stop offset="1" stopColor="#ADA8D1" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint2_linear_80_1585" x1="29.8884" x2="33.7004" y1="144.486" y2="107.874">
              <stop stopColor="#F5FFFE" />
              <stop offset="1" stopColor="#ADA8D1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Stars1() {
  return (
    <div className="h-[1192.55px] relative w-[30px]" data-name="Stars">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 1193">
        <g id="Stars">
          <g filter="url(#filter0_f_80_1605)" id="falling-star">
            <path d={svgPaths.p3151c580} fill="url(#paint0_linear_80_1605)" />
          </g>
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="130.215" id="filter0_f_80_1605" width="18.1126" x="7.37019" y="7.71664">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feGaussianBlur result="effect1_foregroundBlur_80_1605" stdDeviation="2.5" />
          </filter>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_80_1605" x1="18.9799" x2="22.4848" y1="132.556" y2="98.8943">
            <stop stopColor="#F5FFFE" />
            <stop offset="1" stopColor="#ADA8D1" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Falling() {
  return (
    <div className="absolute contents left-[-105px] top-[-172px]" data-name="falling">
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.6324312090873718)+(var(--transform-inner-height)*0.7746164798736572)))] items-center justify-center left-[508px] top-[-172px] w-[calc(1px*((var(--transform-inner-height)*0.6324312090873718)+(var(--transform-inner-width)*0.7746164798736572)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "1400" } as React.CSSProperties}>
        <div className="flex-none rotate-[320.77deg]">
          <Stars />
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.6324312090873718)+(var(--transform-inner-height)*0.7746164798736572)))] items-center justify-center left-[-105px] top-[-12px] w-[calc(1px*((var(--transform-inner-height)*0.6324312090873718)+(var(--transform-inner-width)*0.7746164798736572)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "1192.53125" } as React.CSSProperties}>
        <div className="flex-none rotate-[320.77deg]">
          {[...Array(2).keys()].map((_, i) => (
            <Stars1 key={i} />
          ))}
        </div>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*0.6324312090873718)+(var(--transform-inner-height)*0.7746164798736572)))] items-center justify-center left-[-100px] top-[-51px] w-[calc(1px*((var(--transform-inner-height)*0.6324312090873718)+(var(--transform-inner-width)*0.7746164798736572)))]" style={{ "--transform-inner-width": "30", "--transform-inner-height": "1192.53125" } as React.CSSProperties}>
        <div className="flex-none rotate-[320.77deg]" />
      </div>
    </div>
  );
}

function Component4() {
  return (
    <div className="absolute left-[calc(50%-259px)] size-[8px] top-[calc(50%-343px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 4">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
          <g id="Component 4">
            <g filter="url(#filter0_fn_80_1599)" id="idle">
              <circle cx="6" cy="6" fill="var(--fill-0, #D9D9D9)" r="4" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="12" id="filter0_fn_80_1599" width="12" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1599" stdDeviation="1" />
              <feTurbulence baseFrequency="5 5" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1599" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1599">
                <feMergeNode in="effect1_foregroundBlur_80_1599" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component5() {
  return (
    <div className="absolute left-[calc(50%-579px)] size-[4px] top-[calc(50%-369px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 5">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component6() {
  return (
    <div className="absolute left-[calc(50%-493px)] size-[4px] top-[calc(50%-114px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 6">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component7() {
  return (
    <div className="absolute left-[calc(50%-407px)] size-[4px] top-[calc(50%+141px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 7">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component8() {
  return (
    <div className="absolute left-[calc(50%-321px)] size-[4px] top-[calc(50%+396px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 8">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component9() {
  return (
    <div className="absolute left-[calc(50%-55px)] size-[4px] top-[calc(50%+283px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 9">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component10() {
  return (
    <div className="absolute left-[calc(50%+83px)] size-[4px] top-[calc(50%+252px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 10">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component11() {
  return (
    <div className="absolute left-[calc(50%+220px)] size-[2px] top-[calc(50%+220px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 11">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component12() {
  return (
    <div className="absolute left-[calc(50%+172px)] size-[2px] top-[calc(50%+367px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 12">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component14() {
  return (
    <div className="absolute left-[calc(50%+232px)] size-[4px] top-[calc(50%+250px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 14">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component17() {
  return (
    <div className="absolute left-[calc(50%+171px)] size-[4px] top-[calc(50%+181px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 17">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component18() {
  return (
    <div className="absolute left-[calc(50%+464px)] size-[4px] top-[calc(50%-236px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 18">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component19() {
  return (
    <div className="absolute left-[calc(50%+430px)] size-[2px] top-[calc(50%-308px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 19">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component20() {
  return (
    <div className="absolute left-[calc(50%+345px)] size-[2px] top-[calc(50%-324px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 20">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component21() {
  return (
    <div className="absolute left-[calc(50%+294px)] size-[2px] top-[calc(50%-381px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 21">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component22() {
  return (
    <div className="absolute left-[calc(50%+254px)] size-[2px] top-[calc(50%-360px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 22">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component23() {
  return (
    <div className="absolute left-[calc(50%+272px)] size-[2px] top-[calc(50%-322px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 23">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component24() {
  return (
    <div className="absolute left-[calc(50%+184px)] size-[2px] top-[calc(50%-335px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 24">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component25() {
  return (
    <div className="absolute left-[calc(50%+135px)] size-[2px] top-[calc(50%-390px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 25">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component15() {
  return (
    <div className="absolute left-[calc(50%+178px)] size-[4px] top-[calc(50%+202px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 15">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 6">
          <g id="Component 5">
            <g filter="url(#filter0_fn_80_1532)" id="idle">
              <circle cx="3" cy="3" fill="var(--fill-0, #D9D9D9)" r="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1532" width="6" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1532" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1532" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1532">
                <feMergeNode in="effect1_foregroundBlur_80_1532" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component16() {
  return (
    <div className="absolute h-[4px] left-[calc(50%+267.5px)] top-[calc(50%+185px)] translate-x-[-50%] translate-y-[-50%] w-[5px]" data-name="Component 16">
      <div className="absolute inset-[-25%_-20%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 6">
          <g id="Component 16">
            <g filter="url(#filter0_fn_80_1608)" id="idle">
              <ellipse cx="3.5" cy="3" fill="var(--fill-0, #D9D9D9)" rx="2.5" ry="2" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_fn_80_1608" width="7" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1608" stdDeviation="0.5" />
              <feTurbulence baseFrequency="10 10" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1608" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1608">
                <feMergeNode in="effect1_foregroundBlur_80_1608" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component13() {
  return (
    <div className="absolute left-[calc(50%+428px)] size-[2px] top-[calc(50%+146px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 13">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Stars3() {
  return (
    <div className="absolute left-[calc(50%-47px)] size-[2px] top-[calc(50%-247.999px)] translate-x-[-50%] translate-y-[-50%]" data-name="stars">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component2() {
  return (
    <div className="absolute left-[calc(50%+28px)] size-[2px] top-[calc(50%-309px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 2">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Component3() {
  return (
    <div className="absolute left-[calc(50%-124px)] size-[2px] top-[calc(50%-367.999px)] translate-x-[-50%] translate-y-[-50%]" data-name="Component 3">
      <div className="absolute inset-[-25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4 4">
          <g id="Component 11">
            <g filter="url(#filter0_fn_80_1576)" id="idle">
              <circle cx="2" cy="2" fill="var(--fill-0, #D9D9D9)" r="1" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="3" id="filter0_fn_80_1576" width="3" x="0.5" y="0.5">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1576" stdDeviation="0.25" />
              <feTurbulence baseFrequency="20 20" numOctaves="3" result="noise" seed="833" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_80_1576" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_80_1576">
                <feMergeNode in="effect1_foregroundBlur_80_1576" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Still() {
  return (
    <div className="absolute contents left-[calc(50%-57.5px)] top-[calc(50%+3.5px)] translate-x-[-50%] translate-y-[-50%]" data-name="still">
      <Component4 />
      <Component5 />
      <Component6 />
      <Component7 />
      <Component8 />
      <Component9 />
      <Component10 />
      <Component11 />
      <Component12 />
      <Component14 />
      <Component17 />
      <Component18 />
      <Component19 />
      <Component20 />
      <Component21 />
      <Component22 />
      <Component23 />
      <Component24 />
      <Component25 />
      <Component15 />
      <Component16 />
      <Component13 />
      <Stars3 />
      <Component2 />
      <Component3 />
    </div>
  );
}

function Stars4() {
  return (
    <div className="absolute contents left-[-105px] top-[-172px]" data-name="stars">
      <Falling />
      <Still />
    </div>
  );
}

function SpaceTexture() {
  return <div className="absolute bg-[rgba(0,0,0,0.6)] h-[832px] left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] w-[1280px]" data-name="space-texture" />;
}

function Intial() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="intial">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#4d4d56] text-[14px] text-nowrap tracking-[2px] whitespace-pre">{`] . . `}</p>
    </div>
  );
}

function Message() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="message">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#5b5b5b] text-[14px] text-nowrap tracking-[2px] whitespace-pre">{`pixelete any svg icons [ . . `}</p>
    </div>
  );
}

function BxsUpArrow() {
  return (
    <div className="relative size-[12px]" data-name="bxs:up-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="bxs:up-arrow">
          <path d={svgPaths.p2b78e580} id="Vector" stroke="var(--stroke-0, #CDD0D5)" strokeWidth="0.75" />
        </g>
      </svg>
    </div>
  );
}

function BxsUpArrow1() {
  return (
    <div className="relative size-[12px]" data-name="bxs:up-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="bxs:up-arrow">
          <path d={svgPaths.p32948980} id="Vector" stroke="var(--stroke-0, #CDD0D5)" strokeWidth="0.75" />
        </g>
      </svg>
    </div>
  );
}

function BxsUpArrow2() {
  return (
    <div className="relative size-[12px]" data-name="bxs:up-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="bxs:up-arrow">
          <path d={svgPaths.p1e6b1880} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BxsUpArrow3() {
  return (
    <div className="relative size-[12px]" data-name="bxs:up-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="bxs:up-arrow">
          <path d={svgPaths.p17629460} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BxsUpArrow4() {
  return (
    <div className="relative size-[12px]" data-name="bxs:up-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="bxs:up-arrow">
          <path d={svgPaths.p1b119400} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BxsUpArrow5() {
  return (
    <div className="relative size-[12px]" data-name="bxs:up-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="bxs:up-arrow">
          <path d={svgPaths.p36a8d680} id="Vector" stroke="var(--stroke-0, #CDD0D5)" strokeWidth="0.75" />
        </g>
      </svg>
    </div>
  );
}

function BxsUpArrow7() {
  return (
    <div className="relative size-[12px]" data-name="bxs:up-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="bxs:up-arrow">
          <path d={svgPaths.p350dedf0} id="Vector" stroke="var(--stroke-0, #CDD0D5)" strokeWidth="0.75" />
        </g>
      </svg>
    </div>
  );
}

function Shapes() {
  return (
    <div className="box-border content-stretch flex gap-[7px] items-center opacity-40 pb-0 pt-[7px] px-0 relative" data-name="shapes">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow1 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow2 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow3 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow4 />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          {[...Array(2).keys()].map((_, i) => (
            <BxsUpArrow5 key={i} />
          ))}
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]" />
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "11.984375", "--transform-inner-height": "11.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow7 />
        </div>
      </div>
    </div>
  );
}

function Instruction() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-start relative shrink-0" data-name="instruction">
      <Intial />
      <Message />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Shapes />
        </div>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="box-border content-stretch flex gap-[2px] items-center justify-center overflow-clip px-0 py-[3px] relative rounded-[12px] shrink-0" data-name="button">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#5b5b5b] text-[13px] text-nowrap whitespace-pre">about</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="box-border content-stretch flex gap-[2px] items-center justify-center overflow-clip px-0 py-[3px] relative rounded-[12px] shrink-0" data-name="button">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#5b5b5b] text-[13px] text-nowrap whitespace-pre">why i made this</p>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative shrink-0 w-[155px]" data-name="actions">
      <Button />
      <Button1 />
    </div>
  );
}

function Head() {
  return (
    <div className="relative shrink-0 w-full" data-name="head">
      <div className="size-full">
        <div className="box-border content-stretch flex items-start justify-between pl-[60px] pr-[160px] py-0 relative w-full">
          <Instruction />
          <Actions />
        </div>
      </div>
    </div>
  );
}

function Layer1() {
  return (
    <div className="[grid-area:1_/_1] h-[444px] ml-0 mt-0 relative w-[880px]" data-name="layer-1">
      <div className="absolute inset-[-0.11%_-0.06%_-11.15%_-11.36%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 981 495">
          <g id="layer-1">
            <g filter="url(#filter0_f_80_1590)" id="glow-1">
              <path d={svgPaths.p6772000} fill="url(#paint0_linear_80_1590)" />
            </g>
            <path d={svgPaths.pf227980} fill="var(--fill-0, #1A1D22)" id="shape" />
            <g id="base-control">
              <g filter="url(#filter1_n_80_1590)" id="base-control_2">
                <path d={svgPaths.p38826000} fill="var(--fill-0, #192123)" />
                <path d={svgPaths.pdd59880} stroke="url(#paint1_linear_80_1590)" strokeLinecap="round" />
              </g>
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="239.5" id="filter0_f_80_1590" width="504" x="-1.7266e-06" y="255">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1590" stdDeviation="50" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="399" id="filter1_n_80_1590" width="881" x="99.5001" y="0.5">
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
              <feMerge result="effect1_noise_80_1590">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_80_1590" x1="252" x2="252" y1="355" y2="391">
              <stop stopColor="#57DC5C" />
              <stop offset="1" stopColor="#306932" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_80_1590" x1="796.792" x2="801.777" y1="1" y2="267.249">
              <stop stopColor="#4DFF4C" />
              <stop offset="1" stopColor="#213E20" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Circles() {
  return (
    <div className="content-stretch flex gap-[8px] items-center opacity-10 relative shrink-0 w-full" data-name="circles">
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
      <div className="bg-[#d9d9d9] shrink-0 size-[8px]" />
      <div className="relative shrink-0 size-[6px]">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-[-1px] pointer-events-none" />
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-[223px]">
      <div className="basis-0 bg-[#2b363c] grow h-[2px] min-h-px min-w-px shrink-0" />
      <div className="bg-[#2b363c] h-[2px] shrink-0 w-[149px]" />
    </div>
  );
}

function Frame36() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-[10px] items-start ml-[627px] mt-[348.67px] relative w-[232px]">
      <Circles />
      <Frame29 />
    </div>
  );
}

function PauseIcon() {
  return (
    <div className="content-stretch flex gap-[7px] h-[10px] items-center relative shrink-0" data-name="Pause Icon">
      <div className="bg-[#d9d9d9] h-full shrink-0 w-[4px]" data-name="Pause Bar" />
      <div className="bg-[#d9d9d9] h-full shrink-0 w-[4px]" data-name="Pause Bar" />
    </div>
  );
}

function IconAndNameContainer() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative rounded-[10px] shrink-0" data-name="Icon and Name Container">
      <PauseIcon />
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
    <div className="[grid-area:1_/_1] box-border content-stretch flex gap-[30px] h-[82px] items-center ml-0 mt-[352.67px] pl-[16px] pr-[32px] py-0 relative" data-name="app-info">
      <Rect />
      <Frame38 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="[grid-area:1_/_1] box-border gap-[6px] grid grid-cols-[repeat(5,_minmax(0px,_1fr))] grid-rows-[repeat(3,_minmax(0px,_1fr))] h-[32px] ml-[496px] mt-[348.67px] opacity-10 relative w-[54px]">
      <div className="[grid-area:1_/_1] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:1_/_2] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:1_/_3] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:2_/_1] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:2_/_2] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:2_/_3] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:2_/_4] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:3_/_2] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:3_/_3] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:3_/_4] bg-[#d9d9d9] shrink-0 size-[6px]" />
      <div className="[grid-area:3_/_5] bg-[#d9d9d9] shrink-0 size-[6px]" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex gap-[6px] h-[6px] items-center ml-0 mt-0 relative">
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
      <div className="bg-[#55db54] h-full shrink-0 w-[2px]" />
    </div>
  );
}

function Group1() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[310px] mt-[388.67px] place-items-start relative">
      <Frame26 />
      <div className="[grid-area:1_/_1] h-[2px] ml-0 mt-[16px] relative w-[248px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 248 2">
          <g id="Vector">
            <path d="M0 0H81V2H0V0Z" fill="url(#paint0_linear_80_1523)" />
            <path d="M81 0H248V2H81V0Z" fill="url(#paint1_linear_80_1523)" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_80_1523" x1="0" x2="248" y1="1" y2="1">
              <stop stopColor="#55DB54" />
              <stop offset="1" stopColor="#00070D" />
            </linearGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_80_1523" x1="0" x2="248" y1="1" y2="1">
              <stop stopColor="#55DB54" />
              <stop offset="1" stopColor="#00070D" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Layer2() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[9.33px] place-items-start relative" data-name="layer-2">
      <Frame36 />
      <div className="[grid-area:1_/_1] h-[20px] ml-[532.148px] mt-[0.67px] relative w-[220.597px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 221 20">
          <g id="Vector">
            <path d={svgPaths.p304dc780} fill="var(--fill-0, #282D2E)" />
            <path d={svgPaths.p41bf880} fill="var(--fill-0, #282D2E)" />
            <path d={svgPaths.p2413d300} fill="var(--fill-0, #282D2E)" />
            <path d={svgPaths.p28c79700} fill="var(--fill-0, #282D2E)" />
            <path d={svgPaths.p3866ef0} fill="var(--fill-0, #282D2E)" />
          </g>
        </svg>
      </div>
      <div className="[grid-area:1_/_1] h-[4.743px] ml-[53px] mt-[25.928px] relative w-[166px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 5">
          <path d={svgPaths.p1c306780} fill="var(--fill-0, #53BF5A)" id="Rectangle 15" />
        </svg>
      </div>
      <div className="[grid-area:1_/_1] h-[20px] ml-[10.17px] mt-[313.542px] relative w-[19.66px]" data-name="white-glow-2">
        <div className="absolute inset-[1.8%_-222.04%_-415%_-20.35%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 68 103">
            <g filter="url(#filter0_d_80_1540)" id="white-glow-2">
              <path d={svgPaths.p3233ae80} fill="var(--fill-0, white)" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="102.64" id="filter0_d_80_1540" width="67.3143" x="3.00061e-06" y="0.360447">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dx="20" dy="59" />
                <feGaussianBlur stdDeviation="12" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_80_1540" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_80_1540" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <AppInfo />
      <div className="[grid-area:1_/_1] h-[30.67px] ml-[346px] mt-0 relative w-[187.5px]" data-name="Union">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 188 31">
          <path d={svgPaths.p4a15c00} fill="var(--fill-0, #282D2E)" id="Union" />
        </svg>
      </div>
      <Frame28 />
      <Group1 />
      <div className="[grid-area:1_/_1] flex h-[56.24px] items-center justify-center ml-[847.009px] mt-[315.155px] relative w-[32.763px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[56.24px] relative w-[32.763px]" data-name="white-glow-1">
            <div className="absolute inset-[-83.54%_-158.71%_-138.69%_-231.97%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 161 182">
                <g filter="url(#filter0_d_80_1510)" id="white-glow-1">
                  <path d={svgPaths.p18d34200} fill="var(--fill-0, white)" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="181.223" id="filter0_d_80_1510" width="160.763" x="5.26842e-05" y="0.0167291">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                    <feOffset dx="-12" dy="14" />
                    <feGaussianBlur stdDeviation="32" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.8 0" />
                    <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_80_1510" />
                    <feBlend in="SourceGraphic" in2="effect1_dropShadow_80_1510" mode="normal" result="shape" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Layer3() {
  return (
    <div className="[grid-area:1_/_1] h-[198.426px] ml-[467px] mt-[123.576px] relative w-[84.65px]" data-name="layer-3">
      <div className="absolute inset-[-50.4%_-118.13%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 285 399">
          <g id="layer-3">
            <g filter="url(#filter0_f_80_1520)" id="glow-2">
              <path d={svgPaths.p21130f80} fill="url(#paint0_linear_80_1520)" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="398.426" id="filter0_f_80_1520" width="284.65" x="0" y="-0.000165267">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_80_1520" stdDeviation="50" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_80_1520" x1="139" x2="103.456" y1="197.424" y2="197.424">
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
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative" data-name="body">
      <Layer1 />
      <Layer2 />
      <Layer3 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p2efc3b00} fill="var(--fill-0, #CDD0D5)" id="Vector" />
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

function Upload() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[12px] shrink-0" data-name="upload">
      <Icons />
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Upload Icon</p>
    </div>
  );
}

function Icons1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="icons">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icons">
          <path d={svgPaths.p2cc3e000} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-bl-[12px] rounded-br-[4px] rounded-tl-[12px] rounded-tr-[4px] shrink-0" data-name="button">
      <Icons1 />
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">SVG</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.pc0e3800} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame1 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[#4d4d56] relative rounded-bl-[4px] rounded-br-[12px] rounded-tl-[4px] rounded-tr-[12px] shrink-0 size-[32px]" data-name="button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[24px] py-[6px] relative size-[32px]">
          <Icons2 />
        </div>
      </div>
    </div>
  );
}

function Download() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="download">
      <Button2 />
      <Button3 />
    </div>
  );
}

function Presets() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="presets">
      <Upload />
      <Download />
    </div>
  );
}

function UploadAnimation() {
  return (
    <div className="h-[15px] relative shrink-0 w-[267px]" data-name="upload-animation">
      <p className="absolute font-['Orbit:Regular',_sans-serif] leading-[normal] left-0 not-italic text-[12px] text-white top-0 w-[312px] whitespace-pre-wrap">{`<  u p l o a d   s o m e t h i n g  >`}</p>
    </div>
  );
}

function Canvas() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex flex-col gap-[10px] h-[212px] items-center justify-center overflow-clip px-[77px] py-0 relative rounded-[15px] shrink-0 w-[426px]" data-name="canvas">
      <UploadAnimation />
    </div>
  );
}

function Canvas1() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0" data-name="canvas">
      <Presets />
      <Canvas />
    </div>
  );
}

function Earth() {
  return (
    <div className="basis-0 bg-[#53bf5a] grow h-[32px] min-h-px min-w-px relative rounded-bl-[99px] rounded-br-[4px] rounded-tl-[99px] rounded-tr-[4px] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)] shrink-0" data-name="earth">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#192123] text-[12px] text-nowrap whitespace-pre">..]EARTH[..</p>
        </div>
      </div>
    </div>
  );
}

function Space1() {
  return (
    <div className="basis-0 bg-[#4d4d56] grow h-[32px] min-h-px min-w-px relative rounded-bl-[4px] rounded-br-[99px] rounded-tl-[4px] rounded-tr-[99px] shrink-0" data-name="space">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">..]SPACE[..</p>
        </div>
      </div>
    </div>
  );
}

function Tab() {
  return (
    <div className="content-stretch flex gap-[4px] items-start justify-center relative shrink-0 w-[220px]" data-name="tab">
      <Earth />
      <Space1 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.pa02e2b0} fill="var(--fill-0, #FF00EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons5() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame4 />
    </div>
  );
}

function Idle() {
  return (
    <div className="basis-0 bg-[#4d4d56] grow h-[32px] min-h-px min-w-px relative rounded-[6px] shrink-0" data-name="idle">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[11px] relative w-full">
          <Icons5 />
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#ff00ee] text-[12px] text-nowrap whitespace-pre">Surprise me!</p>
        </div>
      </div>
    </div>
  );
}

function SpecialButton() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-start min-h-px min-w-px relative shrink-0" data-name="special-button">
      <Idle />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_80_1570)" id="Frame">
          <path d={svgPaths.p1c91de00} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_80_1570">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icons6() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame5 />
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px]" data-name="button">
      <Icons6 />
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Gameboy</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p4550200} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons7() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame6 />
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px]" data-name="button">
      <Icons7 />
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Monotone</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.pfcb06f2} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons8() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame7 />
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px]" data-name="button">
      <Icons8 />
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Electric</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p52b0f80} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons9() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame8 />
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[7px] relative rounded-[6px] shrink-0 w-[137px]" data-name="button">
      <Icons9 />
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Alien</p>
    </div>
  );
}

function Presets1() {
  return (
    <div className="content-start flex flex-wrap gap-[4px] items-start relative shrink-0 w-[278px]" data-name="presets">
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
    </div>
  );
}

function Value() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="value">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#53bf5a] text-[12px] text-nowrap whitespace-pre">14x14</p>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="label">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Grid Size</p>
      <Value />
    </div>
  );
}

function Slider() {
  return (
    <div className="bg-[#012a26] h-full mr-[-3px] relative rounded-[4px] shrink-0 w-[4px]" data-name="slider">
      <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function TrackStepActive() {
  return (
    <div className="absolute box-border content-stretch flex h-[32px] items-center left-[calc(50%-41px)] pl-0 pr-[3px] py-0 top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="track-step-active">
      <Slider />
      <div className="flex items-center justify-center mr-[-3px] relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="bg-gradient-to-l blur-[50px] filter from-[#57dc5c] from-[17.021%] h-[30px] to-[#306932] to-[92.648%] w-[51px]" data-name="flame" />
        </div>
      </div>
    </div>
  );
}

function Tracks() {
  return (
    <div className="bg-[#012a26] h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="tracks">
      <div aria-hidden="true" className="absolute border border-[#55db54] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[2px] h-[32px] items-center p-[4px] relative w-full">
          <div className="basis-0 bg-[#55db54] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#55db54] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#55db54] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#55db54] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#55db54] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#55db54] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#53d553] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <div className="basis-0 bg-[#2b363c] grow h-full min-h-px min-w-px rounded-[99px] shrink-0" data-name="track-step-active" />
          <TrackStepActive />
        </div>
      </div>
    </div>
  );
}

function Slider1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="slider">
      <Label />
      <Tracks />
    </div>
  );
}

function SizeController() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex flex-col gap-[24px] h-[80px] items-start justify-center p-[12px] relative rounded-[6px] shrink-0 w-[278px]" data-name="size-controller">
      <Slider1 />
    </div>
  );
}

function ActionBox() {
  return (
    <div className="content-start flex flex-wrap gap-[4px] items-start relative self-stretch shrink-0 w-[278px]" data-name="action-box">
      <SpecialButton />
      <Presets1 />
      <SizeController />
    </div>
  );
}

function Swatch() {
  return (
    <div className="basis-0 bg-[#ff00ee] grow min-h-px min-w-px relative rounded-[99px] shrink-0 w-full" data-name="swatch">
      <div aria-hidden="true" className="absolute border-2 border-[#222328] border-solid inset-0 pointer-events-none rounded-[99px]" />
    </div>
  );
}

function ColorHolder() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex flex-col gap-[10px] h-[188px] items-center justify-center px-[12px] py-[6px] relative rounded-[6px] shrink-0 w-[64px]" data-name="color-holder">
      <Swatch />
    </div>
  );
}

function ActinosContainer() {
  return (
    <div className="bg-[#222328] relative rounded-[12px] shrink-0 w-full" data-name="actinos-container">
      <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[14px_34px_38.2px_0px_rgba(0,0,0,0.25)]" />
      <div className="flex flex-row justify-center size-full">
        <div className="box-border content-stretch flex gap-[4px] items-start justify-center p-[12px] relative w-full">
          <ActionBox />
          <ColorHolder />
        </div>
      </div>
    </div>
  );
}

function MissionControl() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-[370px]" data-name="mission-control">
      <Tab />
      <ActinosContainer />
    </div>
  );
}

function Functions() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex gap-[29px] items-start ml-[38px] mt-[76px] relative w-[833px]" data-name="functions">
      <Canvas1 />
      <MissionControl />
    </div>
  );
}

function System() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="system">
      <Body />
      <Functions />
    </div>
  );
}

function Application() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-center left-[200.11px] top-[122px] w-[879.772px]" data-name="application">
      <Head />
      <System />
    </div>
  );
}

function FrequencyBars() {
  return (
    <div className="box-border content-stretch flex gap-[2.667px] items-center overflow-clip px-[6.667px] py-[4px] relative shrink-0" data-name="frequency-bars">
      <div className="bg-[#4d4d56] h-[6px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[8px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[14px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[16px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[8px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[8px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[6px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[16px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[6px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[16px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#4d4d56] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
    </div>
  );
}

function SoundFrequencyLive() {
  return (
    <div className="content-stretch flex gap-[10.667px] items-center relative shrink-0" data-name="sound-frequency-live">
      <FrequencyBars />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Frame">
          <path d={svgPaths.p31d22d00} fill="var(--fill-0, #4D4D56)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons10() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame9 />
    </div>
  );
}

function SoundControl() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="sound-control">
      <Icons10 />
    </div>
  );
}

function UpperLayer() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="upper-layer">
      <SoundFrequencyLive />
      <SoundControl />
    </div>
  );
}

function Direction() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="direction">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "16", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg] scale-y-[-100%]">
          <div className="h-[12px] relative w-[16px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 12">
              <path d={svgPaths.p1eb4d100} id="Vector" stroke="var(--stroke-0, #5B5B5B)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "16", "--transform-inner-height": "12" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg] scale-y-[-100%]">
          <div className="h-[12px] relative w-[16px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 12">
              <path d={svgPaths.p1eb4d100} id="Vector" stroke="var(--stroke-0, #5B5B5B)" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function AttemptInfo() {
  return (
    <div className="content-stretch flex flex-col font-['Orbit:Regular',_sans-serif] gap-[8px] items-start not-italic relative shrink-0 text-[#5b5b5b] text-[14px] text-nowrap text-right tracking-[2px] whitespace-pre" data-name="attempt-info">
      <p className="leading-[18px] relative shrink-0">mission pixeta</p>
      <p className="leading-[18px] relative shrink-0">
        <span>{`attempts: `}</span>
        <span className="text-[#cdd0d5]">12</span>
      </p>
    </div>
  );
}

function DynamicCoordinates() {
  return (
    <div className="content-stretch flex flex-col font-['Orbit:Regular',_sans-serif] gap-[8px] items-end leading-[0] not-italic relative shrink-0 text-[14px] text-right tracking-[2px]" data-name="dynamic-coordinates">
      <p className="leading-[18px] relative shrink-0 text-[#5b5b5b] text-nowrap whitespace-pre">
        <span>{`R:     `}</span>
        <span className="text-[#cdd0d5]">+306</span>
      </p>
      <p className="leading-[18px] min-w-full relative shrink-0 text-[#5b5b5b] w-[min-content] whitespace-pre-wrap">
        <span>{`P:     `}</span>
        <span className="text-[#cdd0d5]">+309</span>
      </p>
      <p className="leading-[18px] min-w-full relative shrink-0 text-[#cdd0d5] w-[min-content] whitespace-pre-wrap">
        <span className="text-[#5b5b5b]">Y:</span>
        <span>{`     -0`}</span>12
      </p>
    </div>
  );
}

function Info() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="info">
      <AttemptInfo />
      <DynamicCoordinates />
    </div>
  );
}

function InfoLayer() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[304px] items-end left-[calc(50%+0.173px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[1118.35px]" data-name="info-layer">
      <UpperLayer />
      <Direction />
      <Info />
    </div>
  );
}

function Overlay() {
  return <div className="absolute backdrop-blur-[7px] backdrop-filter bg-[rgba(0,0,0,0.5)] h-[832px] left-0 top-0 w-[1280px]" data-name="overlay" />;
}

function Button8() {
  return (
    <div className="box-border content-stretch flex font-['Orbit:Regular',_sans-serif] gap-[2px] items-center justify-center leading-[18px] not-italic px-0 py-[3px] relative rounded-[12px] shrink-0 text-[#53bf5a] text-[13px] text-nowrap whitespace-pre" data-name="button">
      <p className="[text-shadow:#4dff4c_0px_2px_14px] relative shrink-0">..]</p>
      <p className="[text-shadow:#4dff4c_0px_2px_14px] relative shrink-0">💌 Say Hello!</p>
      <p className="[text-shadow:#4dff4c_0px_2px_14px] relative shrink-0">[..</p>
    </div>
  );
}

function Div() {
  return (
    <div className="bg-[#192123] h-[262px] relative shrink-0 w-full" data-name="div">
      <div aria-hidden="true" className="absolute border border-[#4dff4c] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[40px] h-[262px] items-center p-[32px] relative w-full">
          <div className="font-['Orbit:Regular',_sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[14px] text-white w-[min-content]">
            <p className="mb-0">{`Pixeta is a fun project, I enjoyed making this. I believe you will enjoy using it! `}</p>
            <p className="mb-0">&nbsp;</p>
            <p className="mb-0">&nbsp;</p>
            <p>I will really appreciate if you say hello! So..😀</p>
          </div>
          <Button8 />
        </div>
      </div>
    </div>
  );
}

function GridiconsCross() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="gridicons:cross">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="gridicons:cross">
          <path d={svgPaths.paa05040} fill="var(--fill-0, #53BF5A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame181() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[26px] items-center left-[calc(50%+0.5px)] top-1/2 translate-x-[-50%] translate-y-[-50%] w-[377px]">
      <Div />
      <GridiconsCross />
    </div>
  );
}

export default function PixetaV1About() {
  return (
    <div className="bg-[#010d33] relative size-full" data-name="Pixeta v1- About">
      <Space />
      <Stars4 />
      <SpaceTexture />
      <Application />
      <InfoLayer />
      <Overlay />
      <Frame181 />
    </div>
  );
}