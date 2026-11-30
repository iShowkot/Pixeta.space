import React, { useEffect, useRef, useState } from 'react';

interface SpaceProps {
  className?: string;
}

export default function Space({ className = '' }: SpaceProps) {
  const skyRef = useRef<HTMLDivElement>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Mathematical helper functions (converted from SCSS)
  const pow = (base: number, exp: number): number => {
    return Math.pow(base, exp);
  };

  const factorial = (num: number): number => {
    let fact = 1;
    if (num > 0) {
      for (let i = 1; i <= num; i++) {
        fact = fact * i;
      }
    }
    return fact;
  };

  const toUnitlessRad = (angle: number): number => {
    // Assuming angle is in degrees, convert to radians
    return (angle * Math.PI) / 180;
  };

  const sin = (angle: number): number => {
    const a = toUnitlessRad(angle);
    let sinValue = a;
    const precision = 10;
    for (let n = 1; n <= precision; n++) {
      sinValue = sinValue + (pow(-1, n) / factorial(2 * n + 1)) * pow(a, 2 * n + 1);
    }
    return sinValue;
  };

  const cos = (angle: number): number => {
    const a = toUnitlessRad(angle);
    let cosValue = 1;
    const precision = 10;
    for (let n = 1; n <= precision; n++) {
      cosValue = cosValue + (pow(-1, n) / factorial(2 * n)) * pow(a, 2 * n);
    }
    return cosValue;
  };

  // Generate keyframe animations dynamically
  const generateKeyframes = (): string => {
    let keyframes = '';
    
    // Fade animations
    for (let i = 1; i <= 10; i++) {
      const start = Math.floor(Math.random() * 20);
      const end = start + 10;
      keyframes += `
        @keyframes fade${i} {
          ${start}% { opacity: 0; }
          ${end}% { opacity: 1; }
          100% { opacity: 1; }
        }
      `;
    }

    // Movement animations
    for (let i = 1; i <= 90; i++) {
      const angle = i * 4;
      const radians = (Math.PI * 2 * angle) / 360;
      const y = 80 * Math.sin(radians);
      const x = 80 * Math.cos(radians);
      keyframes += `
        @keyframes anim${angle} {
          100% {
            transform: translate(${x}vw, ${y}vh);
          }
        }
      `;
    }

    // Twinkle animation for glittering stars
    keyframes += `
      @keyframes twinkle {
        0% {
          opacity: 1;
          transform: scale(1);
          box-shadow: 0px 0px 20px 0px rgba(255, 255, 255, 0.8);
        }
        50% {
          opacity: 0.4;
          transform: scale(0.8);
          box-shadow: 0px 0px 5px 0px rgba(255, 255, 255, 0.3);
        }
        100% {
          opacity: 1;
          transform: scale(1.2);
          box-shadow: 0px 0px 30px 0px rgba(255, 255, 255, 1);
        }
      }
    `;

    return keyframes;
  };

  // Create a single star element
  const createStar = (index: number) => {
    const size = Math.round(Math.random()) + 1;
    const duration = Math.random() * 80000 + 20000; // Slower: 20-100 seconds instead of 5-45
    const angle = index - (index % 4);
    const fadeAnimation = Math.floor(Math.random() * 10) + 1;
    
    // Star brightness variations
    const starType = Math.random();
    let brightness, glowSize, twinkle;
    
    if (starType < 0.3) {
      // 30% - Dimmed stars
      brightness = 0.3 + Math.random() * 0.4; // 0.3 to 0.7 opacity
      glowSize = 5 + Math.random() * 10; // Small glow
      twinkle = '';
    } else if (starType < 0.8) {
      // 50% - Normal stars  
      brightness = 0.7 + Math.random() * 0.2; // 0.7 to 0.9 opacity
      glowSize = 10 + Math.random() * 15; // Medium glow
      twinkle = '';
    } else {
      // 20% - Glittering stars
      brightness = 0.9 + Math.random() * 0.1; // 0.9 to 1.0 opacity
      glowSize = 20 + Math.random() * 25; // Large glow
      const twinkleDuration = 2000 + Math.random() * 3000; // 2-5 second twinkle
      twinkle = `, twinkle ${twinkleDuration}ms ease-in-out infinite alternate`;
    }

    return {
      id: index,
      size,
      duration,
      angle,
      fadeAnimation,
      brightness,
      glowSize,
      twinkle,
      style: {
        position: 'absolute' as const,
        top: '50%',
        left: '50%',
        opacity: 0,
        background: 'white',
        boxShadow: `0px 0px ${glowSize}px 0px rgba(255, 255, 255, ${brightness})`,
        borderRadius: '100%',
        transformOrigin: '0, 0',
        animation: `anim${angle} ${duration}ms linear infinite, fade${fadeAnimation} ${duration}ms linear infinite${twinkle}`,
        animationDelay: '-30s, -30s',
        width: `${size}px`,
        height: `${size}px`,
      }
    };
  };

  // Initialize stars
  const initializeStars = () => {
    if (!skyRef.current || isInitialized) return;

    const stars = [];
    for (let i = 0; i < 360; i++) {
      stars.push(createStar(i));
    }

    setIsInitialized(true);
    return stars;
  };

  const [stars, setStars] = useState<ReturnType<typeof createStar>[]>([]);

  useEffect(() => {
    // Inject keyframes into document head
    const styleSheet = document.createElement('style');
    styleSheet.textContent = generateKeyframes();
    document.head.appendChild(styleSheet);

    // Initialize stars after component mounts
    const starData = initializeStars();
    if (starData) {
      setStars(starData);
    }

    return () => {
      // Cleanup: remove injected styles
      if (document.head.contains(styleSheet)) {
        document.head.removeChild(styleSheet);
      }
    };
  }, []);

  return (
    <div 
      ref={skyRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        background: `
          linear-gradient(to bottom right, #012710 0%, #000 45%) bottom right / 50% 50% no-repeat,
          linear-gradient(to bottom left, #012710 0%, #000 45%) bottom left / 50% 50% no-repeat,
          linear-gradient(to top left, #012710 0%, #000 45%) top left / 50% 50% no-repeat,
          linear-gradient(to top right, #012710 0%, #000 45%) top right / 50% 50% no-repeat
        `
      }}
    >
      {stars.map((star) => (
        <span
          key={star.id}
          style={star.style}
        />
      ))}
    </div>
  );
}