import React from 'react';
import svgPaths from "../../imports/svg-bal7k0ysrh";
import { PixelationConfig, renderPixelatedCanvas } from '../../utils/pixelation';

// Upload Animation Component with Typing Effect
function UploadAnimation() {
  const [displayText, setDisplayText] = React.useState('');
  const fullText = '<  u p l o a d   s o m e t h i n g  >';
  
  React.useEffect(() => {
    let currentIndex = 0;
    let isTyping = true;
    
    const typeText = () => {
      if (!isTyping) return;
      
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        // Reset and start over
        currentIndex = 0;
        setDisplayText('');
      }
    };
    
    const interval = setInterval(typeText, 100); // Type every 100ms
    
    return () => {
      clearInterval(interval);
      isTyping = false;
    };
  }, []);

  return (
    <div className="h-[15px] relative shrink-0 w-[267px]" data-name="upload-animation">
      <div className="absolute font-['Orbit:Regular',_sans-serif] leading-[0] left-0 not-italic text-[12px] text-white top-0 w-[312px]">
        <p className="leading-[normal] whitespace-pre-wrap">
          {displayText}
          <span className="animate-pulse">|</span>
        </p>
      </div>
    </div>
  );
}

// Uploaded Component - Left Side (Original SVG or Image)
function Uploaded({ svgContent, svgFile }: { svgContent?: string | null; svgFile?: File | null }) {
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Create object URL for image files
  React.useEffect(() => {
    if (svgFile && !svgContent) {
      // This is an image file (not SVG)
      const url = URL.createObjectURL(svgFile);
      setImageUrl(url);
      
      return () => {
        URL.revokeObjectURL(url);
        setImageUrl(null);
      };
    } else {
      setImageUrl(null);
    }
  }, [svgFile, svgContent]);

  // Fix SVG aspect ratio by constraining width/height attributes
  React.useEffect(() => {
    if (svgContent && containerRef.current) {
      const svgElement = containerRef.current.querySelector('svg');
      if (svgElement) {
        // Store original dimensions if they exist
        const originalWidth = svgElement.getAttribute('width');
        const originalHeight = svgElement.getAttribute('height');
        const viewBox = svgElement.getAttribute('viewBox');
        
        // If no viewBox, try to create one from width/height
        if (!viewBox && originalWidth && originalHeight) {
          const w = parseFloat(originalWidth);
          const h = parseFloat(originalHeight);
          if (!isNaN(w) && !isNaN(h)) {
            svgElement.setAttribute('viewBox', `0 0 ${w} ${h}`);
          }
        }
        
        // Remove fixed width/height attributes to allow responsive scaling
        svgElement.removeAttribute('width');
        svgElement.removeAttribute('height');
        
        // Ensure it scales to fit container while preserving aspect ratio
        svgElement.style.maxWidth = '180px';
        svgElement.style.maxHeight = '180px';
        svgElement.style.width = '100%';
        svgElement.style.height = '100%';
        svgElement.style.objectFit = 'contain';
      }
    }
  }, [svgContent]);

  return (
    <div className="bg-[rgba(255,255,255,0.8)] overflow-clip relative rounded-bl-[16.563px] rounded-tl-[16.563px] shrink-0 size-[212px] flex items-center justify-center" data-name="uploaded">
      {svgContent ? (
        // Display SVG content with aspect ratio preservation
        <div 
          ref={containerRef}
          className="max-w-[180px] max-h-[180px] flex items-center justify-center"
          dangerouslySetInnerHTML={{ __html: svgContent }}
        />
      ) : imageUrl ? (
        // Display raster image with aspect ratio preservation
        <img 
          src={imageUrl} 
          alt="Uploaded" 
          className="max-w-[180px] max-h-[180px] w-auto h-auto object-contain"
        />
      ) : (
        // Fallback placeholder if no content
        <div className="absolute size-[180px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="fix-area" style={{ left: "calc(50% + 0.104px)" }}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 180 180">
            <g id="fix-area">
              <path d={svgPaths.p32acb800} fill="var(--fill-0, black)" id="Vector" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}

// Pixeted Component - Right Side (Pixelated) with Real-Time Animation Support
function Pixeted({ pixelatedData, config }: { pixelatedData?: ImageData | null; config?: PixelationConfig }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const animationFrameRef = React.useRef<number>();
  const baseCanvasRef = React.useRef<HTMLCanvasElement>();

  // Animation state
  const [animationTime, setAnimationTime] = React.useState(0);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !pixelatedData || !config) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Regenerate base canvas when pixelatedData or config changes
    baseCanvasRef.current = renderPixelatedCanvas(pixelatedData, config, 180);
    const baseCanvas = baseCanvasRef.current;
    
    // Animation rendering function
    const renderFrame = (time: number) => {
      if (!canvas || !ctx || !baseCanvas) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Center positioning
      const offsetX = (180 - baseCanvas.width) / 2;
      const offsetY = (180 - baseCanvas.height) / 2;
      
      // Disable image smoothing for crisp pixels
      ctx.imageSmoothingEnabled = false;

      // Apply animation effects based on config.ambientAnimation
      if (config.ambientAnimation === 'static' || !config.ambientAnimation) {
        // No animation - just draw normally
        ctx.drawImage(baseCanvas, offsetX, offsetY);
      } else {
        // Apply animation effects
        applyAmbientAnimation(ctx, baseCanvas, offsetX, offsetY, time, config.ambientAnimation);
      }

      // Continue animation loop for non-static animations
      if (config.ambientAnimation !== 'static') {
        animationFrameRef.current = requestAnimationFrame(renderFrame);
      }
    };

    // Start animation or render static frame
    if (config.ambientAnimation === 'static' || !config.ambientAnimation) {
      renderFrame(0);
    } else {
      animationFrameRef.current = requestAnimationFrame(renderFrame);
    }

    // Cleanup function
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [pixelatedData, config]);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Animation effects function
  const applyAmbientAnimation = (
    ctx: CanvasRenderingContext2D, 
    baseCanvas: HTMLCanvasElement, 
    offsetX: number, 
    offsetY: number, 
    time: number,
    animationType: string
  ) => {
    const normalizedTime = time * 0.001; // Convert to seconds

    switch (animationType) {
      case 'glitter_pixel':
        // Random pixel glitter effect
        ctx.drawImage(baseCanvas, offsetX, offsetY);
        
        // Add random glitter pixels
        for (let i = 0; i < 8; i++) {
          const x = Math.random() * 180;
          const y = Math.random() * 180;
          const alpha = Math.sin(normalizedTime * 8 + i) * 0.5 + 0.5;
          
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
          ctx.fillRect(x, y, 2, 2);
        }
        break;

      case 'pulse_breathe':
        // Breathing pulse effect
        const pulseScale = 0.98 + Math.sin(normalizedTime * 2) * 0.02;
        const pulseAlpha = 0.8 + Math.sin(normalizedTime * 2) * 0.2;
        
        ctx.save();
        ctx.globalAlpha = pulseAlpha;
        ctx.translate(90, 90); // Center of 180x180 canvas
        ctx.scale(pulseScale, pulseScale);
        ctx.translate(-90, -90);
        ctx.drawImage(baseCanvas, offsetX, offsetY);
        ctx.restore();
        break;

      case 'pixel_scanline':
        // Retro scanline effect
        ctx.drawImage(baseCanvas, offsetX, offsetY);
        
        const scanlineY = (normalizedTime * 60) % 180;
        const gradient = ctx.createLinearGradient(0, scanlineY - 10, 0, scanlineY + 10);
        gradient.addColorStop(0, 'rgba(0, 255, 255, 0)');
        gradient.addColorStop(0.5, 'rgba(0, 255, 255, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, scanlineY - 10, 180, 20);
        break;

      case 'electric_flicker':
        // Electric flicker effect
        const flickerIntensity = Math.random() > 0.95 ? Math.random() * 0.5 : 0;
        const electricAlpha = 1 - flickerIntensity;
        
        ctx.save();
        ctx.globalAlpha = electricAlpha;
        ctx.drawImage(baseCanvas, offsetX, offsetY);
        
        // Add electric spark overlay
        if (flickerIntensity > 0) {
          ctx.globalAlpha = flickerIntensity;
          ctx.fillStyle = '#00ffff';
          ctx.fillRect(0, 0, 180, 180);
          ctx.globalCompositeOperation = 'screen';
        }
        ctx.restore();
        break;

      case 'cosmic_drift':
        // Cosmic drift effect with subtle movement
        const driftX = Math.sin(normalizedTime * 0.5) * 2;
        const driftY = Math.cos(normalizedTime * 0.3) * 1.5;
        const cosmicAlpha = 0.9 + Math.sin(normalizedTime * 1.5) * 0.1;
        
        ctx.save();
        ctx.globalAlpha = cosmicAlpha;
        ctx.drawImage(baseCanvas, offsetX + driftX, offsetY + driftY);
        
        // Add cosmic particles
        for (let i = 0; i < 5; i++) {
          const particleX = (normalizedTime * 20 + i * 36) % 180;
          const particleY = 90 + Math.sin(normalizedTime * 2 + i) * 30;
          const particleAlpha = Math.sin(normalizedTime * 3 + i) * 0.3 + 0.2;
          
          ctx.fillStyle = `rgba(147, 51, 234, ${particleAlpha})`;
          ctx.fillRect(particleX, particleY, 1, 1);
        }
        ctx.restore();
        break;

      default:
        // Fallback to static
        ctx.drawImage(baseCanvas, offsetX, offsetY);
    }
  };

  return (
    <div className="bg-white overflow-clip relative rounded-br-[16.563px] rounded-tr-[16.563px] shrink-0 size-[212px] flex items-center justify-center" data-name="pixeted">
      {pixelatedData ? (
        <canvas 
          ref={canvasRef}
          width={180}
          height={180}
          className="max-w-[180px] max-h-[180px]"
        />
      ) : (
        // Fallback placeholder if no pixelated data
        <div className="absolute size-[180px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="fix-area" style={{ left: "calc(50% - 0.104px)" }}>
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 180 180">
            <g id="fix-area">
              <path d={svgPaths.p3d029d00} fill="var(--fill-0, #FF00EE)" id="Vector" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}

// Canvas Component Interface
export interface CanvasProps {
  state?: 'empty' | 'active';
  className?: string;
  svgContent?: string | null;
  svgFile?: File | null;
  pixelatedData?: ImageData | null;
  config?: PixelationConfig;
  onUpload?: () => void;
  onFileDrop?: (file: File) => void;
}

// Canvas Component - EXACT FIGMA DESIGN
export function Canvas({
  state = 'empty',
  className = "",
  svgContent,
  svgFile,
  pixelatedData,
  config,
  onUpload,
  onFileDrop
}: CanvasProps) {
  // Drag and drop state
  const [isDragging, setIsDragging] = React.useState(false);
  
  // Handle drag over
  const handleDragOver = React.useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  // Handle drag enter
  const handleDragEnter = React.useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  // Handle drag leave
  const handleDragLeave = React.useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Only set dragging to false if we're leaving the canvas area itself
    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  }, []);

  // Handle file drop
  const handleDrop = React.useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0 && onFileDrop) {
      const file = files[0];
      onFileDrop(file);
    }
  }, [onFileDrop]);
  
  if (state === 'empty') {
    return (
      <div 
        className={`bg-[#4d4d56] relative rounded-[15px] w-[426px] h-[212px] ${className}`} 
        data-name="canvas"
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div 
          className={`flex flex-col items-center justify-center gap-[10px] px-[77px] py-0 relative size-full shrink-0 cursor-pointer transition-all duration-150 ${
            isDragging 
              ? 'bg-[#53BF5A] bg-opacity-20 scale-[0.98]' 
              : 'hover:opacity-90'
          }`}
          onClick={onUpload}
        >
          {/* Noise texture overlay to match Figma design */}
          <div 
            className="absolute inset-0 opacity-[0.35] pointer-events-none rounded-[15px]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='3.2' numOctaves='8' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              mixBlendMode: 'overlay'
            }}
          />
          <UploadAnimation />
          {isDragging && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
              <div className="font-['Orbit:Regular',_sans-serif] text-[14px] text-[#53BF5A] animate-pulse">
                Drop file to upload
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Active state - Side-by-side layout with uploaded and pixeted
  if (state === 'active') {
    return (
      <div 
        className={`bg-[#4d4d56] relative rounded-[15px] w-[426px] h-[212px] ${className}`} 
        data-name="canvas"
      >
        <div className="content-stretch flex gap-[2.208px] items-center justify-center relative size-full">
          <Uploaded svgContent={svgContent} svgFile={svgFile} />
          <Pixeted pixelatedData={pixelatedData} config={config} />
        </div>
      </div>
    );
  }

  // Fallback
  return (
    <div 
      className={`bg-[#4d4d56] relative rounded-[15px] size-full ${className}`} 
      data-name="canvas"
    >
      {/* Unknown state */}
    </div>
  );
}

export default Canvas;
