import svgPaths from "./svg-trrvlamhsr";

function Button() {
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
          <Button />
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

export default function Modal() {
  return (
    <div className="content-stretch flex flex-col gap-[26px] items-center relative size-full" data-name="modal">
      <Div />
      <GridiconsCross />
    </div>
  );
}