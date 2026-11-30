import svgPaths from "./svg-p4gop6ii0n";

function Frame() {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p2b0c3c00} fill="var(--fill-0, #53BF5A)" id="Vector" />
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

export default function Hover() {
  return (
    <div className="bg-[#4d4d56] relative rounded-[6px] size-full" data-name="hover">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[24px] py-[6px] relative size-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#53bf5a] text-[12px] text-nowrap whitespace-pre">Transparent</p>
          <Icons />
        </div>
      </div>
    </div>
  );
}