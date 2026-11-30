import svgPaths from "./svg-r5pppxwtsa";

export default function IconAndNameContainer() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative rounded-[10px] size-full" data-name="Icon and Name Container">
      <div className="relative shrink-0 size-[13px]" data-name="pixeta-space">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
          <path d={svgPaths.p3fb04e00} fill="var(--fill-0, white)" id="pixeta-space" />
        </svg>
      </div>
      <p className="font-['Orbit:Regular',_sans-serif] leading-[18px] not-italic relative shrink-0 text-[#b8b8b8] text-[14px] text-nowrap whitespace-pre">Pixeta</p>
    </div>
  );
}