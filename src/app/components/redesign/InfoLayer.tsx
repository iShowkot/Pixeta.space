import React, { useEffect, useState } from 'react';
import svgPaths from "../../imports/svg-991zf9wfhg";
import { playClickSound, playHoverSound } from '../../utils/sounds';
import Button from './Button';

function FrequencyBars({ isSoundEnabled }: { isSoundEnabled: boolean }) {
  const [animationFrames, setAnimationFrames] = useState<number[]>([6, 8, 10, 14, 16, 10, 8, 8, 6, 10, 10, 16, 10, 6, 16, 10]);
  
  // Base heights for each bar (static when sound is off)
  const baseHeights = [6, 8, 10, 14, 16, 10, 8, 8, 6, 10, 10, 16, 10, 6, 16, 10];
  
  useEffect(() => {
    if (!isSoundEnabled) {
      // Return to base heights when sound is off
      setAnimationFrames(baseHeights);
      return;
    }

    // Animate bars when sound is enabled
    const animationInterval = setInterval(() => {
      setAnimationFrames(prev => 
        prev.map((_, index) => {
          // Create different frequency patterns for each bar
          const time = Date.now() / 1000;
          const frequency = 0.8 + (index * 0.2); // Different speeds
          const amplitude = 3 + (index % 4); // Different intensities
          const baseHeight = baseHeights[index];
          
          // Generate pseudo-random wave patterns
          const wave1 = Math.sin(time * frequency) * amplitude;
          const wave2 = Math.sin(time * frequency * 1.5 + index) * (amplitude * 0.5);
          const wave3 = Math.sin(time * frequency * 0.7 + index * 2) * (amplitude * 0.3);
          
          const totalWave = wave1 + wave2 + wave3;
          const newHeight = Math.max(4, Math.min(18, baseHeight + totalWave));
          
          return Math.round(newHeight);
        })
      );
    }, 100); // Update every 100ms for smooth animation

    return () => clearInterval(animationInterval);
  }, [isSoundEnabled]);

  return (
    <div className="box-border content-stretch flex gap-[2.667px] items-center overflow-clip px-[6.667px] py-[4px] relative shrink-0 h-[24px] w-[76px]" data-name="frequency-bars">
      {/* Original dynamic animation system with fixed container to prevent layout shifts */}
      {animationFrames.map((height, index) => (
        <div 
          key={index}
          className={`rounded-[132px] shrink-0 w-[2px] transition-all duration-100 ease-out ${
            isSoundEnabled ? 'bg-[#53bf5a]' : 'bg-[#4d4d56]'
          }`}
          style={{ 
            height: `${height}px`,
            position: 'relative',
            top: `${(16 - height) / 2}px` // Center bars vertically within fixed container
          }}
          data-name="level-indicator" 
        />
      ))}
    </div>
  );
}

function SoundFrequencyLive({ isSoundEnabled }: { isSoundEnabled: boolean }) {
  return (
    <div className="content-stretch flex gap-[10.667px] items-center relative shrink-0" data-name="sound-frequency-live">
      <FrequencyBars isSoundEnabled={isSoundEnabled} />
    </div>
  );
}

function SoundControl({ isSoundEnabled, onToggleSound }: { isSoundEnabled: boolean; onToggleSound: () => void }) {
  // For now using same icon for both states until user provides speaker-off icon
  // TODO: Replace with actual speaker-off icon path when provided
  const iconPath = isSoundEnabled ? svgPaths.p31d22d00 : svgPaths.p31d22d00; // speaker-off path needed
  
  // Test function to manually trigger sounds
  const testSounds = () => {
    console.log('🧪 Testing all sounds manually...');
    playClickSound();
    setTimeout(() => {
      console.log('🧪 Testing hover sound...');
      playHoverSound();
    }, 300);
    setTimeout(() => {
      console.log('🧪 Testing click sound again...');
      playClickSound();
    }, 600);
  };
  
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="sound-control">
      <button
        onClick={() => {
          console.log('🎵 Sound toggle clicked - current state:', isSoundEnabled);
          // Always play click sound to test if sound is working
          playClickSound();
          onToggleSound();
        }}
        onDoubleClick={testSounds} // Double-click to test all sounds
        onMouseEnter={() => {
          if (isSoundEnabled) {
            console.log('🎵 Hover over sound button');
            playHoverSound();
          }
        }}
        className="overflow-clip relative shrink-0 size-[16px] cursor-pointer hover:opacity-80 transition-all duration-150 ease-out"
        data-name="icons"
        title={isSoundEnabled ? "Turn sound off (double-click to test all sounds)" : "Turn sound on (double-click to test all sounds)"}
      >
        <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <g id="Frame">
              <path 
                d={iconPath} 
                fill={isSoundEnabled ? "#53BF5A" : "#4D4D56"} 
                id="Vector" 
                className="transition-colors duration-150 ease-out"
              />
            </g>
          </svg>
        </div>
      </button>
    </div>
  );
}

function Top({ isSoundEnabled, onToggleSound }: { isSoundEnabled: boolean; onToggleSound: () => void }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="top">
      <SoundFrequencyLive isSoundEnabled={isSoundEnabled} />
      <SoundControl isSoundEnabled={isSoundEnabled} onToggleSound={onToggleSound} />
    </div>
  );
}

function Intial() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="intial">
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#4d4d56] text-[14px] text-nowrap tracking-[2px]">
        <p className="leading-[18px] whitespace-pre">{`] . . `}</p>
      </div>
    </div>
  );
}

function Message() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="message">
      <div className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[#5b5b5b] text-[14px] text-nowrap tracking-[2px]">
        <p className="leading-[18px] whitespace-pre">{`pixelete any image or svg [ . .`}</p>
      </div>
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
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow />
        </div>
      </div>
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow1 />
        </div>
      </div>
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow2 />
        </div>
      </div>
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow3 />
        </div>
      </div>
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
        <div className="flex-none rotate-[270deg]">
          <BxsUpArrow4 />
        </div>
      </div>
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
        <div className="flex-none rotate-[270deg]">
          {[...Array(2).keys()].map((_, i) => (
            <BxsUpArrow5 key={i} />
          ))}
        </div>
      </div>
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
        <div className="flex-none rotate-[270deg]" />
      </div>
      <div className="flex h-[11.984px] items-center justify-center relative shrink-0 w-[11.984px]">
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

function Actions({ onNavigateToAbout, onNavigateToHowTo }: { 
  onNavigateToAbout: () => void; 
  onNavigateToHowTo: () => void; 
}) {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-center justify-center relative self-stretch shrink-0 w-[155px]" data-name="actions">
      <Button variant="link" onClick={onNavigateToAbout} hideDefaultIcon>
        about
      </Button>
      <Button variant="link" onClick={onNavigateToHowTo} hideDefaultIcon>
        how to use pixeta
      </Button>
    </div>
  );
}

function Head({ onNavigateToAbout, onNavigateToHowTo }: { 
  onNavigateToAbout: () => void; 
  onNavigateToHowTo: () => void; 
}) {
  return (
    <div className="relative shrink-0 w-full" data-name="head">
      <div className="relative size-full">
        <div className="box-border content-stretch flex items-start justify-between pl-[172px] pr-[280px] py-0 relative w-full">
          <Instruction />
          <Actions onNavigateToAbout={onNavigateToAbout} onNavigateToHowTo={onNavigateToHowTo} />
        </div>
      </div>
    </div>
  );
}

function Frame180({ 
  isSoundEnabled, 
  onToggleSound, 
  onNavigateToAbout, 
  onNavigateToHowTo 
}: { 
  isSoundEnabled: boolean; 
  onToggleSound: () => void; 
  onNavigateToAbout: () => void; 
  onNavigateToHowTo: () => void; 
}) {
  return (
    <div className="content-stretch flex flex-col gap-[41px] items-center relative shrink-0 w-full">
      <Top isSoundEnabled={isSoundEnabled} onToggleSound={onToggleSound} />
      <Head onNavigateToAbout={onNavigateToAbout} onNavigateToHowTo={onNavigateToHowTo} />
    </div>
  );
}

function Direction() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="direction">
      <div className="flex h-[16px] items-center justify-center relative shrink-0 w-[12px]">
        <div className="flex-none rotate-[270deg] scale-y-[-100%]">
          <div className="h-[12px] relative w-[16px]" data-name="Vector">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 12">
              <path d={svgPaths.p1eb4d100} id="Vector" stroke="var(--stroke-0, #5B5B5B)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex h-[16px] items-center justify-center relative shrink-0 w-[12px]">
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

function AttemptInfo({ downloadCount }: { downloadCount: number }) {
  return (
    <div className="content-stretch flex flex-col font-['Orbit:Regular',_sans-serif] gap-[8px] items-start leading-[0] not-italic relative shrink-0 text-[#5b5b5b] text-[14px] text-nowrap text-right tracking-[2px]" data-name="attempt-info">
      <div className="relative shrink-0">
        <p className="leading-[18px] text-nowrap whitespace-pre">mission pixeta</p>
      </div>
      <div className="relative shrink-0">
        <p className="leading-[18px] text-nowrap whitespace-pre">
          <span>{`attempts: `}</span>
          <span className="text-[#cdd0d5]">{downloadCount}</span>
        </p>
      </div>
    </div>
  );
}

function DynamicCoordinates() {
  const [roll, setRoll] = React.useState(306);
  const [pitch, setPitch] = React.useState(309);
  const [yaw, setYaw] = React.useState(-12);

  React.useEffect(() => {
    const updateCoordinates = () => {
      // Simulate realistic spacecraft attitude changes
      setRoll(prev => {
        const drift = (Math.random() - 0.5) * 2; // ±1 degree drift
        const newValue = prev + drift;
        // Keep roll within realistic bounds (-180 to +360)
        return Math.max(-180, Math.min(360, Math.round(newValue * 10) / 10));
      });

      setPitch(prev => {
        const drift = (Math.random() - 0.5) * 1.5; // ±0.75 degree drift
        const newValue = prev + drift;
        // Keep pitch within realistic bounds (-90 to +90)
        return Math.max(-90, Math.min(90, Math.round(newValue * 10) / 10));
      });

      setYaw(prev => {
        const drift = (Math.random() - 0.5) * 1.2; // ±0.6 degree drift
        const newValue = prev + drift;
        // Keep yaw within realistic bounds (-180 to +180)
        return Math.max(-180, Math.min(180, Math.round(newValue * 10) / 10));
      });
    };

    // Update every 150ms for smooth, realistic changes
    const interval = setInterval(updateCoordinates, 150);
    return () => clearInterval(interval);
  }, []);

  const formatValue = (value: number, isYaw = false) => {
    if (isYaw) {
      return value >= 0 ? `+${String(Math.abs(value)).padStart(3, '0')}` : `-${String(Math.abs(value)).padStart(3, '0')}`;
    }
    // Format all values to be exactly 4 characters wide for consistent positioning
    const absValue = Math.abs(value);
    const sign = value >= 0 ? '+' : '-';
    return `${sign}${String(absValue).padStart(3, '0')}`;
  };

  return (
    <div className="content-stretch flex flex-col font-['Orbit:Regular',_sans-serif] gap-[8px] items-end leading-[0] not-italic relative shrink-0 text-[14px] text-right tracking-[2px]" data-name="dynamic-coordinates">
      <div className="relative shrink-0 text-[#5b5b5b] text-nowrap">
        <p className="leading-[18px] whitespace-pre">
          <span>{`R:     `}</span>
          <span className="text-[#cdd0d5] inline-block w-[32px] text-right">{formatValue(roll)}</span>
        </p>
      </div>
      <div className="min-w-full relative shrink-0 text-[#5b5b5b]" style={{ width: "min-content" }}>
        <p className="leading-[18px] whitespace-pre-wrap">
          <span>{`P:     `}</span>
          <span className="text-[#cdd0d5] inline-block w-[32px] text-right">{formatValue(pitch)}</span>
        </p>
      </div>
      <div className="min-w-full relative shrink-0 text-[#cdd0d5]" style={{ width: "min-content" }}>
        <p className="leading-[18px] whitespace-pre-wrap">
          <span className="text-[#5b5b5b]">Y:</span>
          <span>{`     `}</span>
          <span className="text-[#cdd0d5] inline-block w-[32px] text-right">{formatValue(yaw, true)}</span>
        </p>
      </div>
    </div>
  );
}

function MissionInfo({ downloadCount }: { downloadCount: number }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="mission-info">
      <AttemptInfo downloadCount={downloadCount} />
      <DynamicCoordinates />
    </div>
  );
}

export default function InfoLayer({ 
  downloadCount, 
  isSoundEnabled, 
  onToggleSound, 
  onNavigateToAbout, 
  onNavigateToHowTo 
}: { 
  downloadCount: number;
  isSoundEnabled: boolean;
  onToggleSound: () => void;
  onNavigateToAbout: () => void;
  onNavigateToHowTo: () => void;
}) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[249px] items-start left-0 top-0 w-[1118.35px]" data-name="info-layer">
      <Frame180 isSoundEnabled={isSoundEnabled} onToggleSound={onToggleSound} onNavigateToAbout={onNavigateToAbout} onNavigateToHowTo={onNavigateToHowTo} />
      <Direction />
      <MissionInfo downloadCount={downloadCount} />
    </div>
  );
}