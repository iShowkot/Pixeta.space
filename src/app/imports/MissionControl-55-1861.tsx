import svgPaths from "./svg-p38r8nkzik";
import imgSwatch from "figma:asset/7f12ea1300756f144a0fb5daaf68dbfc01103a46.png";

function Button() {
  return (
    <div className="basis-0 bg-[#4d4d56] grow h-[32px] min-h-px min-w-px relative rounded-bl-[99px] rounded-br-[4px] rounded-tl-[99px] rounded-tr-[4px] shrink-0" data-name="button">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap">
            <p className="leading-[18px] whitespace-pre">]..EARTH..[</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="basis-0 bg-[#53bf5a] grow h-[32px] min-h-px min-w-px relative rounded-bl-[4px] rounded-br-[99px] rounded-tl-[4px] rounded-tr-[99px] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)] shrink-0" data-name="button">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#192123] text-[12px] text-nowrap">
            <p className="leading-[18px] whitespace-pre">..]SPACE[..</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tab() {
  return (
    <div className="content-stretch flex gap-[4px] items-start justify-center relative shrink-0 w-[220px]" data-name="tab">
      <Button />
      <Button1 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p2b0c3c00} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icons2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[16px]" data-name="icons">
      <Frame2 />
    </div>
  );
}

function Select() {
  return (
    <div className="bg-[#4d4d56] h-[40px] relative rounded-[6px] shrink-0 w-full" data-name="select">
      <div className="flex flex-row items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[40px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap">
            <p className="leading-[18px] whitespace-pre">Transparent</p>
          </div>
          <Icons2 />
        </div>
      </div>
    </div>
  );
}

function ShapeSelection() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="shape-selection">
      <div className="absolute bg-[#222328] inset-[8.333%]" data-name="idle" />
    </div>
  );
}

function ShapeSelection1() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="shape-selection">
      <div className="absolute bg-[#222328] inset-[8.333%] rounded-[1110px]" data-name="circle" />
    </div>
  );
}

function ShapeSelection2() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="shape-selection">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="shape-selection">
          <path d={svgPaths.p1df93f80} fill="var(--fill-0, #222328)" id="star" />
        </g>
      </svg>
    </div>
  );
}

function ShapeSelection3() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="shape-selection">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="shape-selection">
          <path d={svgPaths.p32b04ea0} fill="var(--fill-0, #222328)" id="triangle" />
        </g>
      </svg>
    </div>
  );
}

function ShapeSelection4() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="shape-selection">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="shape-selection">
          <path d={svgPaths.p1b298c40} fill="var(--fill-0, #222328)" id="hexagon" />
        </g>
      </svg>
    </div>
  );
}

function ShapeSelector() {
  return (
    <div className="bg-[#4d4d56] relative rounded-[6px] shrink-0 w-full" data-name="shape-selector">
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex gap-[16px] items-center justify-center p-[8px] relative w-full">
          <ShapeSelection />
          <ShapeSelection1 />
          <ShapeSelection2 />
          <ShapeSelection3 />
          <ShapeSelection4 />
        </div>
      </div>
    </div>
  );
}

function Value() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-end relative shrink-0" data-name="value">
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#53bf5a] text-[12px] text-nowrap">
        <p className="leading-[18px] whitespace-pre">14x14</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="label">
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap">
        <p className="leading-[18px] whitespace-pre">Grid Size</p>
      </div>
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
    <div className="absolute box-border content-stretch flex h-[32px] items-center pl-0 pr-[3px] py-0 top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="track-step-active" style={{ left: "calc(50% - 41px)" }}>
      <div className="flex items-center justify-center mr-[-3px] relative shrink-0">
        <div className="flex-none scale-y-[-100%]">
          <div className="bg-gradient-to-l blur-[50px] filter from-[#57dc5c] from-[17.021%] h-[30px] to-[#306932] to-[92.648%] w-[51px]" data-name="flame" />
        </div>
      </div>
      <Slider />
    </div>
  );
}

function Tracks() {
  return (
    <div className="bg-[#012a26] h-[32px] relative rounded-[6px] shrink-0 w-full" data-name="tracks">
      <div aria-hidden="true" className="absolute border border-[#55db54] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <div className="flex flex-row items-center relative size-full">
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
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="slider-1">
      <Label />
      <Tracks />
    </div>
  );
}

function SizeController() {
  return (
    <div className="basis-0 bg-[#4d4d56] grow min-h-px min-w-px relative rounded-[6px] shrink-0 w-full" data-name="size-controller">
      <div className="flex flex-col justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[8px] items-start justify-center p-[12px] relative size-full">
          <Slider1 />
        </div>
      </div>
    </div>
  );
}

function ActionBox() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[4px] grow h-[188px] items-start min-h-px min-w-px relative shrink-0" data-name="action-box">
      <Select />
      <ShapeSelector />
      <SizeController />
    </div>
  );
}

function Swatch() {
  return (
    <div className="basis-0 bg-[#1fcf00] grow min-h-px min-w-px relative rounded-bl-[4px] rounded-br-[4px] rounded-tl-[99px] rounded-tr-[99px] shrink-0 w-full" data-name="swatch">
      <div aria-hidden="true" className="absolute border-2 border-[#222328] border-solid inset-0 pointer-events-none rounded-bl-[4px] rounded-br-[4px] rounded-tl-[99px] rounded-tr-[99px]" />
    </div>
  );
}

function Swatch1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px pointer-events-none relative rounded-[4px] shrink-0 w-full" data-name="swatch">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover rounded-[4px] size-full" src={imgSwatch} />
      <div aria-hidden="true" className="absolute border-2 border-[#222328] border-solid inset-0 rounded-[4px]" />
    </div>
  );
}

function Swatch3() {
  return (
    <div className="basis-0 bg-[#ff00ee] grow min-h-px min-w-px relative rounded-bl-[99px] rounded-br-[99px] rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-full" data-name="swatch">
      <div aria-hidden="true" className="absolute border-2 border-[#222328] border-solid inset-0 pointer-events-none rounded-bl-[99px] rounded-br-[99px] rounded-tl-[4px] rounded-tr-[4px]" />
    </div>
  );
}

function ColorHolder() {
  return (
    <div className="bg-[#4d4d56] box-border content-stretch flex flex-col gap-px h-[188px] items-center justify-center p-[12px] relative rounded-[6px] shrink-0 w-[64px]" data-name="color-holder">
      <Swatch />
      {[...Array(2).keys()].map((_, i) => (
        <Swatch1 key={i} />
      ))}
      <Swatch3 />
    </div>
  );
}

function ActinosContainer() {
  return (
    <div className="bg-[#222328] relative rounded-[12px] shrink-0 w-full" data-name="actinos-container">
      <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[14px_34px_38.2px_0px_rgba(0,0,0,0.25)]" />
      <div className="flex flex-row justify-center relative size-full">
        <div className="box-border content-stretch flex gap-[4px] items-start justify-center p-[12px] relative w-full">
          <ActionBox />
          <ColorHolder />
        </div>
      </div>
    </div>
  );
}

export default function MissionControl() {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative size-full" data-name="mission-control">
      <Tab />
      <ActinosContainer />
    </div>
  );
}