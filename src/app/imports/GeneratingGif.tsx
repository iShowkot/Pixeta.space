function Button() {
  return (
    <div className="box-border content-stretch flex gap-[2px] items-center justify-center overflow-clip px-0 py-[3px] relative rounded-[12px] shrink-0" data-name="button">
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#5b5b5b] text-[13px] text-nowrap whitespace-pre">cancel</p>
    </div>
  );
}

export default function GeneratingGif() {
  return (
    <div className="bg-[#192123] relative size-full" data-name="generating-gif">
      <div aria-hidden="true" className="absolute border border-[#4dff4c] border-solid inset-[-0.5px] pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex items-center justify-between px-[24px] py-[20px] relative size-full">
          <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#108317] text-[14px] text-nowrap whitespace-pre">Generating GIF.. ..]0%[..</p>
          <Button />
        </div>
      </div>
    </div>
  );
}