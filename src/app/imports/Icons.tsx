import svgPaths from "./svg-lsznwwqt9w";

function Frame() {
  return (
    <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Frame">
          <path d={svgPaths.p991d080} fill="var(--fill-0, #CDD0D5)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function Icons() {
  return (
    <div className="relative size-full" data-name="icons">
      <Frame />
    </div>
  );
}