function FrequencyBars() {
  return (
    <div className="box-border content-stretch flex gap-[2.667px] items-center overflow-clip px-[6.667px] py-[4px] relative shrink-0" data-name="frequency-bars">
      <div className="bg-[#53bf5a] h-[6px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[8px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[14px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[16px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[8px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[8px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[6px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[16px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[6px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[16px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
      <div className="bg-[#53bf5a] h-[10px] rounded-[132px] shrink-0 w-[2px]" data-name="level-indicator" />
    </div>
  );
}

export default function SoundFrequencyLive() {
  return (
    <div className="content-stretch flex gap-[10.667px] items-center relative size-full" data-name="sound-frequency-live">
      <FrequencyBars />
    </div>
  );
}