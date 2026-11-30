import React, { useState, useEffect } from 'react';
import { toggleBackgroundMusic, playHoverSound, playClickSound } from '../../utils/sounds';

interface SoundControlProps {
  className?: string;
}

export default function SoundControl({ className = "" }: SoundControlProps) {
  const [isMusicEnabled, setIsMusicEnabled] = useState(true);

  const handleToggle = () => {
    playClickSound();
    const newState = toggleBackgroundMusic();
    setIsMusicEnabled(newState);
  };

  return (
    <button
      onClick={handleToggle}
      onMouseEnter={playHoverSound}
      className={`
        fixed top-4 right-4 z-50
        w-12 h-12 rounded-full
        bg-[#4d4d56] hover:bg-[#5a5a62]
        border-2 border-[#53bf5a] 
        transition-all duration-200 ease-out
        flex items-center justify-center
        shadow-[0px_4px_12px_0px_rgba(0,0,0,0.3)]
        hover:shadow-[0px_4px_18px_0px_rgba(83,191,90,0.4)]
        group cursor-pointer
        ${className}
      `}
      title={isMusicEnabled ? "Mute Background Music" : "Enable Background Music"}
    >
      {isMusicEnabled ? (
        // Music On Icon
        <svg 
          className="w-6 h-6 text-[#53bf5a] group-hover:text-[#ffffff] transition-colors duration-200" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6zM10 19c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
        </svg>
      ) : (
        // Music Off Icon
        <svg 
          className="w-6 h-6 text-[#666] group-hover:text-[#53bf5a] transition-colors duration-200" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M4.27 3L3 4.27l9 9v.28c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4v-1.73L19.73 21 21 19.73 4.27 3zM14 7h4V3h-6v5.18l2 2z"/>
        </svg>
      )}
    </button>
  );
}