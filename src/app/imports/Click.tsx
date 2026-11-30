import svgPaths from "./svg-8oikfyk31j";

function Frame() {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p2b0c3c00} fill="var(--fill-0, #192123)" id="Vector" />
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

function Select() {
  return (
    <div className="absolute bg-[#53bf5a] box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center left-0 overflow-clip px-[24px] py-[6px] rounded-[99px] shadow-[0px_4px_34px_0px_rgba(83,191,90,0.4)] top-0 w-[268px]" data-name="select">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#192123] text-[12px] text-nowrap whitespace-pre">Transparent</p>
      <Icons />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#4d4d56] h-[32px] relative rounded-[12px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Transparent</p>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#4d4d56] h-[32px] relative rounded-[12px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Fill with White</p>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#4d4d56] h-[32px] relative rounded-[12px] shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[24px] py-[6px] relative w-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#cdd0d5] text-[12px] text-nowrap whitespace-pre">Checkboard Pattern</p>
        </div>
      </div>
    </div>
  );
}

function DropdownMenu() {
  return (
    <div className="absolute bg-[#222328] box-border content-stretch flex flex-col gap-[4px] items-start left-0 p-[8px] rounded-[16px] top-[32px] w-[268px]" data-name="dropdown-menu">
      <div aria-hidden="true" className="absolute border border-[#53bf5a] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_36px_0px_rgba(83,191,90,0.8),-24px_28px_28px_0px_rgba(0,0,0,0.29)]" />
      <Button />
      <Button1 />
      <Button2 />
    </div>
  );
}

export default function Click() {
  return (
    <div className="relative size-full" data-name="click">
      <Select />
      <DropdownMenu />
    </div>
  );
}