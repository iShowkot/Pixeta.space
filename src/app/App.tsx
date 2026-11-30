// 🚀 FUNCTIONAL APP WITH SPACE BACKGROUND
// Full pixelated icon generator with animated starfield background

import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";
import ControlBody from "./components/redesign/ControlBody";
import MissionControl from "./components/redesign/MissionControl";
import SpaceControl from "./components/redesign/SpaceControl";
import Canvas from "./components/redesign/Canvas";
import DropdownAction from "./components/redesign/DropdownAction";
import CopyToast from "./components/redesign/CopyToast";
import { ProgressToastManager, updateToastProgress, setToastCancelled } from "./components/redesign/ProgressToastManager";
import Space from "./components/redesign/Space";
import InfoLayer from "./components/redesign/InfoLayer";
import AboutPage from "./components/redesign/AboutPage";
import HowToUsePage from "./components/redesign/HowToUsePage";
import { Toaster } from "./components/ui/sonner";
import svgPaths from "./imports/svg-051hfg6op8";

import {
  PixelationConfig,
  pixelateSVG,
  pixelateImage,
  convertPixelatedToSVG,
  renderPixelatedCanvas,
} from "./utils/pixelation";
import {
  playHoverSound,
  playClickSound,
  startBackgroundMusic,
  setSoundEnabled,
} from "./utils/sounds";
import { toast } from "sonner@2.0.3";

// Types
interface AppState {
  svgContent: string | null;
  svgFile: File | null;
  pixelatedData: ImageData | null;
  config: PixelationConfig; // Single unified config for both tabs ✅
  isProcessing: boolean;
  activeTab: "earth" | "space"; // Tab state for UI only
  isImmutable: boolean; // Immutable mode - locks all interactions
  currentPage: "app" | "about" | "howto"; // Page navigation state
  isPageTransitioning: boolean; // Track page transition animations
}

// Single unified default configuration
const defaultConfig: PixelationConfig = {
  gridSize: 14,
  pixelShape: "square",
  transparencyMode: "preserve",
  colorPalette: ["#FF00EE", "#53BF5A", "#4D4D56", "#CDD0D5"],
  // Space tab specific features included in unified config
  pathQuality: "balanced",
  ambientAnimation: "static",
  colorCount: 4, // Controls Earth tab's color holder count
};

// Canvas Area Components - Following primary button behavior

function UploadButton({ onUpload, disabled }: { onUpload: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={() => {
        if (!disabled) {
          playClickSound();
          onUpload();
        }
      }}
      onMouseEnter={() => !disabled && playHoverSound()}
      disabled={disabled}
      className={`box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-[12px] shrink-0 transition-all duration-150 ease-out group ${
        disabled 
          ? "opacity-50 cursor-not-allowed" 
          : "hover:bg-[#5a5a62] cursor-pointer"
      }`}
      style={{
        backgroundColor: "var(--figma-actions-bg)",
      }}
    >
      <div className="relative shrink-0 size-[16px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 16 16"
        >
          <path
            d={svgPaths.p2efc3b00}
            className={`fill-[var(--figma-text-icons-light)] transition-colors duration-150 ease-out ${!disabled ? "group-hover:!fill-[var(--figma-accent)]" : ""}`}
          />
        </svg>
      </div>
      <div
        className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap transition-colors duration-150 ease-out"
        style={{ color: "var(--figma-text-icons-light)" }}
      >
        <p className={`leading-[18px] whitespace-pre ${!disabled ? "group-hover:!text-[#53bf5a]" : ""}`}>
          Upload
        </p>
      </div>
    </button>
  );
}

// Icons now inline following primary button pattern

function DownloadSvgButton({
  onDownload,
  disabled,
}: {
  onDownload: () => void;
  disabled: boolean;
}) {
  return (
    <button
      onClick={() => {
        if (!disabled) {
          playClickSound();
          onDownload();
        }
      }}
      onMouseEnter={() => !disabled && playHoverSound()}
      disabled={disabled}
      className={`box-border content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[16px] py-[6px] relative rounded-bl-[12px] rounded-br-[4px] rounded-tl-[12px] rounded-tr-[4px] shrink-0 transition-all duration-150 ease-out group ${
        disabled
          ? "opacity-50 cursor-not-allowed"
          : "hover:bg-[#5a5a62] cursor-pointer"
      }`}
      style={{
        backgroundColor: "var(--figma-actions-bg)",
      }}
    >
      <div className="relative shrink-0 size-[16px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 16 16"
        >
          <path
            d={svgPaths.p2cc3e000}
            className={`fill-[var(--figma-text-icons-light)] transition-colors duration-150 ease-out ${!disabled ? "group-hover:!fill-[var(--figma-accent)]" : ""}`}
          />
        </svg>
      </div>
      <div
        className="font-['Orbit:Regular',_sans-serif] leading-[0] not-italic relative shrink-0 text-[12px] text-nowrap transition-colors duration-150 ease-out"
        style={{ color: "var(--figma-text-icons-light)" }}
      >
        <p
          className={`leading-[18px] whitespace-pre ${!disabled ? "group-hover:!text-[#53bf5a]" : ""}`}
        >
          SVG
        </p>
      </div>
    </button>
  );
}

// EllipsisButton components moved to DropdownAction organism

// Helper function to apply animation effects to a canvas for GIF generation
function applyAnimationToCanvas(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  time: number,
  animationType: string
) {
  const normalizedTime = time * 0.001; // Convert to seconds
  const width = canvas.width;
  const height = canvas.height;

  // Store the original image
  const imageData = ctx.getImageData(0, 0, width, height);
  ctx.clearRect(0, 0, width, height);

  switch (animationType) {
    case 'glitter_pixel':
      // Draw original image first
      ctx.putImageData(imageData, 0, 0);
      
      // Add random glitter pixels
      for (let i = 0; i < 20; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const alpha = Math.sin(normalizedTime * 8 + i) * 0.5 + 0.5;
        
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
        ctx.fillRect(x, y, 4, 4);
      }
      break;

    case 'pulse_breathe':
      // Breathing pulse effect
      const pulseScale = 0.98 + Math.sin(normalizedTime * 2) * 0.02;
      const pulseAlpha = 0.8 + Math.sin(normalizedTime * 2) * 0.2;
      
      ctx.save();
      ctx.globalAlpha = pulseAlpha;
      ctx.translate(width / 2, height / 2);
      ctx.scale(pulseScale, pulseScale);
      ctx.translate(-width / 2, -height / 2);
      ctx.putImageData(imageData, 0, 0);
      ctx.restore();
      break;

    case 'pixel_scanline':
      // Draw original image first
      ctx.putImageData(imageData, 0, 0);
      
      // Retro scanline effect
      const scanlineY = (normalizedTime * 120) % height;
      const gradient = ctx.createLinearGradient(0, scanlineY - 20, 0, scanlineY + 20);
      gradient.addColorStop(0, 'rgba(0, 255, 255, 0)');
      gradient.addColorStop(0.5, 'rgba(0, 255, 255, 0.3)');
      gradient.addColorStop(1, 'rgba(0, 255, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, scanlineY - 20, width, 40);
      break;

    case 'electric_flicker':
      // Electric flicker effect
      const flickerIntensity = Math.random() > 0.95 ? Math.random() * 0.5 : 0;
      const electricAlpha = 1 - flickerIntensity;
      
      ctx.save();
      ctx.globalAlpha = electricAlpha;
      ctx.putImageData(imageData, 0, 0);
      
      // Add electric spark overlay
      if (flickerIntensity > 0) {
        ctx.globalAlpha = flickerIntensity;
        ctx.fillStyle = '#00ffff';
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = 'screen';
      }
      ctx.restore();
      break;

    case 'cosmic_drift':
      // Cosmic drift effect with subtle movement
      const driftX = Math.sin(normalizedTime * 0.5) * 4;
      const driftY = Math.cos(normalizedTime * 0.3) * 3;
      const cosmicAlpha = 0.9 + Math.sin(normalizedTime * 1.5) * 0.1;
      
      ctx.save();
      ctx.globalAlpha = cosmicAlpha;
      ctx.putImageData(imageData, driftX, driftY);
      
      // Add cosmic particles
      for (let i = 0; i < 10; i++) {
        const particleX = (normalizedTime * 40 + i * 51) % width;
        const particleY = height / 2 + Math.sin(normalizedTime * 2 + i) * (height / 4);
        const particleAlpha = Math.sin(normalizedTime * 3 + i) * 0.3 + 0.2;
        
        ctx.fillStyle = `rgba(147, 51, 234, ${particleAlpha})`;
        ctx.fillRect(particleX, particleY, 2, 2);
      }
      ctx.restore();
      break;

    default:
      // Fallback to static
      ctx.putImageData(imageData, 0, 0);
  }
}

function DownloadGroup({
  onDownloadSvg,
  disabled,
  onDownloadCountIncrement,
  pixelatedData,
  config,
}: {
  onDownloadSvg: () => void;
  disabled: boolean;
  onDownloadCountIncrement: () => void;
  pixelatedData?: ImageData | null;
  config?: PixelationConfig;
}) {
  // Convert canvas to blob for raster downloads
  const convertToRasterBlob = useCallback(
    (format: "png" | "jpeg"): Promise<Blob | null> => {
      return new Promise((resolve) => {
        if (!pixelatedData || !config) {
          resolve(null);
          return;
        }

        try {
          // Use the existing renderPixelatedCanvas function
          const canvas = renderPixelatedCanvas(
            pixelatedData,
            config,
            512,
          ); // Higher res for downloads
          canvas.toBlob(
            (blob) => resolve(blob),
            format === "png" ? "image/png" : "image/jpeg",
            0.95, // High quality for JPEG
          );
        } catch (error) {
          console.error(
            `Failed to convert to ${format}:`,
            error,
          );
          resolve(null);
        }
      });
    },
    [pixelatedData, config],
  );

  // Download handlers for the DropActionBox organism
  const handleDownloadPNG = useCallback(async () => {
    if (!pixelatedData || !config) return;

    try {
      const blob = await convertToRasterBlob("png");
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "pixelated-icon.png";
        a.click();
        URL.revokeObjectURL(url);
        onDownloadCountIncrement();
      }
    } catch (error) {
      console.error("PNG download failed:", error);
    }
  }, [
    pixelatedData,
    config,
    convertToRasterBlob,
    onDownloadCountIncrement,
  ]);

  const handleDownloadJPEG = useCallback(async () => {
    if (!pixelatedData || !config) return;

    try {
      const blob = await convertToRasterBlob("jpeg");
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "pixelated-icon.jpg";
        a.click();
        URL.revokeObjectURL(url);
        onDownloadCountIncrement();
      }
    } catch (error) {
      console.error("JPEG download failed:", error);
    }
  }, [
    pixelatedData,
    config,
    convertToRasterBlob,
    onDownloadCountIncrement,
  ]);

  const handleDownloadGIF = useCallback(async () => {
    if (!pixelatedData || !config) {
      console.error("GIF download failed: Missing pixelatedData or config");
      toast.error("Cannot generate GIF: No image loaded");
      return;
    }

    let gifEncoder: any = null;
    let workerUrl: string | undefined;
    const toastId = `gif-progress-${Date.now()}`;
    
    // Show custom generating toast with progress manager
    const loadingToastId = toast.custom(
      (t) => (
        <ProgressToastManager
          id={toastId}
          message="Generating GIF"
          onCancel={() => {
            if (gifEncoder) {
              gifEncoder.abort();
            }
            // Don't dismiss immediately - let the abort handler do it
          }}
        />
      ),
      {
        duration: Infinity,
        position: 'top-center',
      }
    );

    try {
      console.log("🎬 Starting GIF generation...", { hasAnimation: config.ambientAnimation !== 'static' });
      
      // Dynamically import gif.js with better error handling
      let GIFConstructor;
      try {
        const GIFModule = await import('gif.js');
        GIFConstructor = GIFModule.default || GIFModule;
        console.log("📦 gif.js loaded successfully");
      } catch (importError) {
        console.error("❌ Failed to import gif.js:", importError);
        toast.dismiss(loadingToastId);
        toast.error("Failed to load GIF encoder library");
        return;
      }
      
      const gifSize = 512;
      
      // Fetch worker script and create blob URL to avoid CORS
      console.log("📦 Fetching GIF worker script...");
      try {
        const workerResponse = await fetch('https://cdn.jsdelivr.net/npm/gif.js@0.2.0/dist/gif.worker.js');
        const workerBlob = await workerResponse.blob();
        workerUrl = URL.createObjectURL(workerBlob);
        console.log("✅ Worker script loaded as blob URL");
      } catch (workerError) {
        console.warn("⚠️ Failed to load worker script, falling back to workers: 0", workerError);
      }
      
      // Create GIF encoder with workers if available
      console.log("📦 Creating GIF encoder...");
      gifEncoder = new (GIFConstructor as any)({
        workers: workerUrl ? 2 : 0,
        quality: 10,
        width: gifSize,
        height: gifSize,
        workerScript: workerUrl,
        debug: true,
      });
      console.log(`✅ GIF encoder created (workers: ${workerUrl ? '2' : '0'})`);

      // Set up event handlers BEFORE adding frames and rendering
      gifEncoder.on('finished', (blob: Blob) => {
        console.log("✅ GIF encoding finished! Size:", blob.size, "bytes");
        toast.dismiss(loadingToastId);
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'pixelated-icon.gif';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        // Clean up after a delay
        setTimeout(() => {
          URL.revokeObjectURL(url);
          if (workerUrl) {
            URL.revokeObjectURL(workerUrl);
          }
        }, 100);
        
        onDownloadCountIncrement();
        toast.custom(() => <CopyToast />, {
          duration: 2000,
          position: 'top-center',
        });
      });

      gifEncoder.on('progress', (progress: number) => {
        // Progress ranges from 30% to 100% (encoding phase)
        const percent = 30 + (progress * 70);
        console.log(`🎨 GIF encoding progress: ${Math.round(percent)}%`);
        
        // Update toast with new progress
        updateToastProgress(toastId, percent);
      });

      gifEncoder.on('abort', () => {
        console.log("❌ GIF encoding was aborted by user");
        setToastCancelled(toastId, true);
        // Clean up worker URL
        if (workerUrl) {
          URL.revokeObjectURL(workerUrl);
        }
        // Auto-dismiss after 2 seconds
        setTimeout(() => {
          toast.dismiss(loadingToastId);
        }, 2000);
      });

      // Determine if we need animation frames
      const hasAnimation = config.ambientAnimation && config.ambientAnimation !== 'static';
      
      // Reduced frame count for better performance (10 frames = 1 second animation)
      const frameCount = hasAnimation ? 10 : 1;
      const frameDelay = hasAnimation ? 100 : 1000;
      
      console.log(`🎞️ Generating ${hasAnimation ? 'animated' : 'static'} GIF with ${frameCount} frame(s)...`);
      
      if (hasAnimation) {
        console.log(`📸 Capturing ${frameCount} animation frames...`);
        
        for (let i = 0; i < frameCount; i++) {
          // Create a new canvas for each frame
          const frameCanvas = document.createElement('canvas');
          frameCanvas.width = gifSize;
          frameCanvas.height = gifSize;
          const frameCtx = frameCanvas.getContext('2d');
          
          if (!frameCtx) {
            throw new Error("Failed to get canvas context for frame");
          }

          // Render the base pixelated image
          const baseCanvas = renderPixelatedCanvas(pixelatedData, config, gifSize);
          
          // Calculate time for this frame (1 second cycle)
          const time = (i / frameCount) * 1000;
          
          // Get image data to apply animation
          frameCtx.drawImage(baseCanvas, 0, 0);
          
          // Apply animation effect for this frame
          applyAnimationToCanvas(frameCtx, frameCanvas, time, config.ambientAnimation);
          
          // Add frame to GIF
          console.log(`  Adding frame ${i + 1}/${frameCount}...`);
          gifEncoder.addFrame(frameCanvas, { delay: frameDelay, copy: true });
          
          // Update progress for frame capture (first 30% of total progress)
          const captureProgress = ((i + 1) / frameCount) * 30;
          updateToastProgress(toastId, captureProgress);
          
          console.log(`  ✅ Frame ${i + 1}/${frameCount} added (progress: ${Math.round(captureProgress)}%)`);
        }
      } else {
        // Static image - single frame
        console.log("📸 Capturing single static frame...");
        const canvas = renderPixelatedCanvas(pixelatedData, config, gifSize);
        console.log("  Adding frame to encoder...");
        gifEncoder.addFrame(canvas, { delay: frameDelay, copy: true });
        updateToastProgress(toastId, 30);
        console.log("  ✅ Static frame added (progress: 30%)");
      }
      
      console.log(`📊 All ${frameCount} frame(s) added successfully`);

      console.log("🎨 Starting GIF rendering (this may take a few seconds)...");
      console.log("⏳ With workers disabled, rendering runs synchronously on main thread");
      
      // Add error handler before rendering
      gifEncoder.on('error', (error: any) => {
        console.error("❌ GIF encoding error:", error);
        toast.dismiss(loadingToastId);
        toast.error(`GIF encoding failed: ${error?.message || 'Unknown error'}`);
      });
      
      // Use setTimeout to allow UI to update
      setTimeout(() => {
        try {
          console.log("🚀 Calling gifEncoder.render()...");
          gifEncoder.render();
          console.log("✅ GIF render() called (waiting for events)");
        } catch (renderError) {
          console.error("❌ Error during render():", renderError);
          toast.dismiss(loadingToastId);
          toast.error(`GIF render failed: ${renderError instanceof Error ? renderError.message : 'Unknown error'}`);
          // Clean up blob URL if it was created
          if (workerUrl) {
            URL.revokeObjectURL(workerUrl);
          }
        }
      }, 100);
      
    } catch (error) {
      toast.dismiss(loadingToastId);
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error("❌ GIF download failed:", errorMessage, error);
      toast.error(`Failed to generate GIF: ${errorMessage}`);
    }
  }, [
    pixelatedData,
    config,
    onDownloadCountIncrement,
  ]);

  const handleCopySVG = useCallback(async () => {
    console.log("🎬 Copy SVG button clicked!", { pixelatedData, config });
    
    if (!pixelatedData || !config) {
      console.error("❌ Cannot copy SVG: Missing pixelatedData or config", { 
        hasPixelatedData: !!pixelatedData, 
        hasConfig: !!config 
      });
      return;
    }

    // Generate SVG code once
    console.log("📝 Generating SVG code...");
    const svgCode = convertPixelatedToSVG(pixelatedData, config, 512);
    console.log("✅ SVG code generated:", svgCode.substring(0, 100) + "...");
    
    // Helper function to copy using textarea fallback method
    const copyWithFallback = () => {
      const textArea = document.createElement("textarea");
      textArea.value = svgCode;
      textArea.style.position = "fixed";
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.width = "2px";
      textArea.style.height = "2px";
      textArea.style.padding = "0";
      textArea.style.border = "none";
      textArea.style.outline = "none";
      textArea.style.boxShadow = "none";
      textArea.style.background = "transparent";
      textArea.setAttribute("readonly", "");
      document.body.appendChild(textArea);
      textArea.select();
      textArea.setSelectionRange(0, svgCode.length);
      
      const success = document.execCommand("copy");
      document.body.removeChild(textArea);
      return success;
    };

    // Try clipboard API first, but silently fall back if blocked
    let copied = false;
    
    try {
      // Check if clipboard API is available and not blocked
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(svgCode);
        copied = true;
        console.log("✅ SVG copied using Clipboard API");
      }
    } catch (error) {
      // Clipboard API blocked or failed - silently continue to fallback
      console.log("📋 Clipboard API unavailable, using fallback method");
    }
    
    // Use fallback if clipboard API didn't work
    if (!copied) {
      try {
        copied = copyWithFallback();
        if (copied) {
          console.log("✅ SVG copied using fallback method");
        }
      } catch (error) {
        console.error("❌ Fallback copy failed:", error);
      }
    }
    
    // Show appropriate feedback
    if (copied) {
      onDownloadCountIncrement();
      toast.custom(() => <CopyToast />, {
        duration: 2000,
        position: 'top-center',
      });
    } else {
      toast.error("Failed to copy SVG. Please try downloading instead.");
    }
  }, [
    pixelatedData,
    config,
    onDownloadCountIncrement,
  ]);

  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0">
      <DownloadSvgButton
        onDownload={onDownloadSvg}
        disabled={disabled}
      />
      <DropdownAction
        disabled={disabled}
        onDownloadPNG={handleDownloadPNG}
        onDownloadJPEG={handleDownloadJPEG}
        onDownloadGIF={handleDownloadGIF}
        onCopySVG={handleCopySVG}
      />
    </div>
  );
}

function Actions({
  onUpload,
  onDownloadSvg,
  hasContent,
  onDownloadCountIncrement,
  pixelatedData,
  config,
  isImmutable,
}: {
  onUpload: () => void;
  onDownloadSvg: () => void;
  hasContent: boolean;
  onDownloadCountIncrement: () => void;
  pixelatedData?: ImageData | null;
  config?: PixelationConfig;
  isImmutable?: boolean;
}) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <UploadButton onUpload={onUpload} disabled={isImmutable} />
      <DownloadGroup
        onDownloadSvg={onDownloadSvg}
        disabled={!hasContent || isImmutable}
        onDownloadCountIncrement={onDownloadCountIncrement}
        pixelatedData={pixelatedData}
        config={config}
      />
    </div>
  );
}

function UploadAnimation() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === "...") return "";
        return prev + ".";
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-[15px] relative shrink-0 w-[267px]">
      <div className="absolute font-['Orbit:Regular',_sans-serif] leading-[0] left-0 not-italic text-[12px] text-white top-0 w-[312px]">
        <p className="leading-[normal] whitespace-pre-wrap">{`<  u p l o a d   s o m e t h i n g  ${dots}>`}</p>
      </div>
    </div>
  );
}

function CanvasArea({
  svgContent,
  svgFile,
  pixelatedData,
  isProcessing,
  onUpload,
  onDownloadSvg,
  config,
  onDownloadCountIncrement,
  isImmutable,
  onFileDrop,
}: {
  svgContent: string | null;
  svgFile: File | null;
  pixelatedData: ImageData | null;
  isProcessing: boolean;
  onUpload: () => void;
  onDownloadSvg: () => void;
  config: PixelationConfig;
  onDownloadCountIncrement: () => void;
  isImmutable?: boolean;
  onFileDrop?: (file: File) => void;
}) {
  return (
    <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0">
      <Actions
        onUpload={onUpload}
        onDownloadSvg={onDownloadSvg}
        hasContent={!!(svgContent || pixelatedData)}
        onDownloadCountIncrement={onDownloadCountIncrement}
        pixelatedData={pixelatedData}
        config={config}
        isImmutable={isImmutable}
      />
      <Canvas
        state={svgContent || pixelatedData ? "active" : "empty"}
        svgContent={svgContent}
        svgFile={svgFile}
        pixelatedData={pixelatedData}
        config={config}
        onUpload={onUpload}
        onFileDrop={onFileDrop}
      />
      {/* Processing indicator overlay - positioned to not affect layout */}
      {isProcessing && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#4d4d56] bg-opacity-80 rounded-[15px] pointer-events-none transition-opacity duration-200 ease-out animate-fadeIn will-change-[opacity]">
          <div className="flex items-center gap-2 text-white">
            <div className="animate-spin w-4 h-4 border-2 border-[#53BF5A] border-t-transparent rounded-full will-change-transform"></div>
            <span className="font-['Orbit:Regular',_sans-serif] text-[12px]">
              Processing...
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// Mobile auto-rotation hook - simulates game-like auto-rotation with CSS transforms
function useMobileOrientation() {
  const [isPhone, setIsPhone] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const [shouldAutoRotate, setShouldAutoRotate] =
    useState(false);
  const [mobileScale, setMobileScale] = useState(1);

  useEffect(() => {
    const checkDevice = () => {
      // Check if device is a phone (more precise detection)
      const isPhoneDevice = window.matchMedia(
        "(max-width: 767px)",
      ).matches;
      const isPortraitOrientation = window.matchMedia(
        "(orientation: portrait)",
      ).matches;

      setIsPhone(isPhoneDevice);
      setIsPortrait(isPortraitOrientation);

      if (isPhoneDevice && isPortraitOrientation) {
        setShouldAutoRotate(true);

        // Calculate optimal scale factor for mobile WITHOUT InfoLayer - MAXIMUM UTILIZATION
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // App dimensions: 1280x720 (landscape)
        // After rotation on portrait phone: we need to fit 1280px in viewport height, 720px in viewport width
        // WITHOUT InfoLayer, we can use VERY aggressive scaling to maximize usability
        const scaleForWidth = (viewportWidth * 0.99) / 720; // 99% of viewport width - maximum utilization
        const scaleForHeight = (viewportHeight * 0.99) / 1280; // 99% of viewport height - maximum utilization

        // Use the smaller scale to ensure everything fits, allow much higher scaling for optimal mobile experience
        const optimalScale = Math.min(
          scaleForWidth,
          scaleForHeight,
          2.0,
        ); // Allow up to 2.0x scaling for maximum mobile usability
        setMobileScale(optimalScale);

        console.log(
          "📱 Mobile auto-rotation activated (InfoLayer hidden):",
          {
            viewportWidth,
            viewportHeight,
            scaleForWidth,
            scaleForHeight,
            optimalScale,
            infoLayerHidden: true,
          },
        );
      } else {
        setShouldAutoRotate(false);
        setMobileScale(1);
      }
    };

    checkDevice();

    // Listen for orientation and viewport changes
    const orientationQuery = window.matchMedia(
      "(orientation: portrait)",
    );
    const deviceQuery = window.matchMedia("(max-width: 767px)");

    orientationQuery.addEventListener("change", checkDevice);
    deviceQuery.addEventListener("change", checkDevice);
    window.addEventListener("resize", checkDevice);

    return () => {
      orientationQuery.removeEventListener(
        "change",
        checkDevice,
      );
      deviceQuery.removeEventListener("change", checkDevice);
      window.removeEventListener("resize", checkDevice);
    };
  }, []);

  return { isPhone, isPortrait, shouldAutoRotate, mobileScale };
}

export default function App() {
  // Mobile orientation detection
  const { shouldAutoRotate, mobileScale } =
    useMobileOrientation();

  // State Management
  const [state, setState] = useState<AppState>({
    svgContent: null,
    svgFile: null,
    pixelatedData: null,
    config: defaultConfig, // Single unified config
    isProcessing: false,
    activeTab: "earth", // Default to Earth tab
    isImmutable: false, // Start in mutable mode - all interactions enabled
    currentPage: "app", // Default to main app page
    isPageTransitioning: false, // No transition on initial load
  });

  // Download counter for mission attempts
  const [downloadCount, setDownloadCount] = useState(0);

  // Sound control state - on by default
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [musicStarted, setMusicStarted] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize background music on component mount
  useEffect(() => {
    console.log(
      "🚀 App mounted - initializing sound system...",
    );
    
    // Aggressive multi-attempt auto-start strategy
    const attempts = [500, 1500, 3000, 5000]; // Try at 0.5s, 1.5s, 3s, 5s
    const timers: NodeJS.Timeout[] = [];
    
    attempts.forEach((delay) => {
      const timer = setTimeout(() => {
        if (isSoundEnabled && !musicStarted) {
          console.log(`🎵 Auto-start attempt at ${delay}ms (may be blocked by browser policy)`);
          startBackgroundMusic();
          setMusicStarted(true);
        }
      }, delay);
      timers.push(timer);
    });

    return () => timers.forEach(timer => clearTimeout(timer));
  }, []);

  // Start music on first user interaction (solves browser autoplay policy)
  useEffect(() => {
    let interactionCount = 0;
    
    const startMusicOnInteraction = () => {
      interactionCount++;
      console.log(`🎵 User interaction #${interactionCount} detected!`);
      
      if (isSoundEnabled) {
        console.log("🎵 Starting background music on user interaction!");
        startBackgroundMusic();
        setMusicStarted(true);
      }
    };

    // Listen for ANY user interaction to start music - attach to document for guaranteed capture
    const events = ['click', 'touchstart', 'keydown', 'mousedown'];
    events.forEach(event => {
      document.addEventListener(event, startMusicOnInteraction, { once: true, capture: true });
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, startMusicOnInteraction, { capture: true });
      });
    };
  }, [isSoundEnabled]);

  // Update sound system when sound state changes
  useEffect(() => {
    console.log("🎵 Sound state changed:", isSoundEnabled);
    setSoundEnabled(isSoundEnabled);
    
    // If sound is re-enabled and music hasn't started, start it
    if (isSoundEnabled && !musicStarted) {
      console.log("🎵 Sound re-enabled, starting background music");
      startBackgroundMusic();
      setMusicStarted(true);
    }
  }, [isSoundEnabled, musicStarted]);

  // Immutable mode toggle for development (Ctrl+Shift+I)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'I') {
        setState((prev) => {
          const newImmutable = !prev.isImmutable;
          console.log(`🔒 Immutable mode ${newImmutable ? 'ENABLED' : 'DISABLED'}`);
          return { ...prev, isImmutable: newImmutable };
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Log immutable mode status on mount
  useEffect(() => {
    console.log(`🔒 App initialized in ${state.isImmutable ? 'IMMUTABLE' : 'MUTABLE'} mode`);
    console.log("🔑 Use Ctrl+Shift+I to toggle immutable mode (development only)");
  }, []);

  // Pixelate the current SVG with the given config
  const processPixelation = useCallback(
    async (svgContent: string, config: PixelationConfig) => {
      if (!svgContent || !config) {
        console.warn(
          "Missing svgContent or config for pixelation",
        );
        return;
      }

      setState((prev) => ({ ...prev, isProcessing: true }));

      try {
        console.log("🚀 Starting pixelation process...");
        const pixelatedData = await pixelateSVG(
          svgContent,
          config,
        );
        console.log("✅ Pixelation completed successfully");
        setState((prev) => ({
          ...prev,
          pixelatedData,
          isProcessing: false,
        }));
      } catch (error) {
        console.error("❌ Pixelation failed:", error);
        // Show error state but don't break the app
        setState((prev) => ({
          ...prev,
          isProcessing: false,
          pixelatedData: null, // Clear any previous data on error
        }));

        // TODO: Could add toast notification here for better UX
        // For now, just log the error for debugging
      }
    },
    [],
  );

  // Handle config changes from MissionControl - NOW UNIFIED AND SYNCED
  const handleConfigChange = useCallback(
    (newConfig: PixelationConfig) => {
      setState((prev) => {
        // Block all config changes in immutable mode
        if (prev.isImmutable) {
          console.log("🔒 Config change blocked - app is in immutable mode");
          return prev;
        }

        // Only update if config actually changed
        const prevConfigStr = JSON.stringify(prev.config);
        const newConfigStr = JSON.stringify(newConfig);
        if (prevConfigStr === newConfigStr) {
          console.log("📋 Config unchanged, skipping update", {
            prevConfig: prev.config,
            newConfig: newConfig
          });
          return prev;
        }
        
        console.log("✅ Config change detected!", {
          prevConfigStr: prevConfigStr.substring(0, 100) + '...',
          newConfigStr: newConfigStr.substring(0, 100) + '...',
          areDifferent: prevConfigStr !== newConfigStr
        });

        console.log("🔧 Unified config updated:", {
          activeTab: prev.activeTab,
          from: prev.config,
          to: newConfig,
          changedFields: Object.keys(newConfig).filter(key => 
            JSON.stringify(prev.config[key as keyof PixelationConfig]) !== 
            JSON.stringify(newConfig[key as keyof PixelationConfig])
          )
        });

        // Update the single unified config - both tabs now see the same changes
        const updatedState = { ...prev, config: newConfig };

        // If we have SVG content, re-pixelate with new unified config
        if (prev.svgContent) {
          console.log(`🔄 Re-pixelating SVG with unified config (from ${prev.activeTab} tab)...`);
          setTimeout(() => processPixelation(prev.svgContent!, newConfig), 0);
        } 
        // If we have a raster image file (PNG/JPG), re-pixelate it
        else if (prev.svgFile && !prev.svgContent) {
          console.log(`🔄 Re-pixelating image with unified config (from ${prev.activeTab} tab)...`);
          setTimeout(async () => {
            try {
              setState((current) => ({ ...current, isProcessing: true }));
              const pixelatedData = await pixelateImage(prev.svgFile!, newConfig);
              setState((current) => ({
                ...current,
                pixelatedData,
                isProcessing: false,
              }));
            } catch (error) {
              console.error("❌ Image re-pixelation failed:", error);
              setState((current) => ({
                ...current,
                isProcessing: false,
              }));
            }
          }, 0);
        }

        return updatedState;
      });
    },
    [processPixelation],
  );

  // Event Handlers
  const handleUpload = useCallback(() => {
    setState((prev) => {
      // Block upload in immutable mode
      if (prev.isImmutable) {
        console.log("🔒 Upload blocked - app is in immutable mode");
        return prev;
      }
      
      // Trigger file input click
      setTimeout(() => fileInputRef.current?.click(), 0);
      return prev;
    });
  }, []);

  // Navigation handlers with dramatic warp transitions
  const handleNavigateToAbout = useCallback(() => {
    playClickSound();
    setState((prev) => ({ ...prev, currentPage: "about", isPageTransitioning: true }));
  }, []);

  const handleNavigateToHowTo = useCallback(() => {
    playClickSound();
    setState((prev) => ({ ...prev, currentPage: "howto", isPageTransitioning: true }));
  }, []);

  const handleNavigateToApp = useCallback(() => {
    playClickSound();
    // Start exit animation
    setState((prev) => ({ ...prev, isPageTransitioning: false }));
    // Wait for exit animation to complete before changing page
    setTimeout(() => {
      setState((prev) => ({ ...prev, currentPage: "app" }));
    }, 600); // Match warpBackdropOut duration
  }, []);

  const handleFileChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) {
        console.warn("No file selected");
        return;
      }

      // Check if immutable mode is active
      setState((prev) => {
        if (prev.isImmutable) {
          console.log("🔒 File change blocked - app is in immutable mode");
          return prev;
        }
        return prev;
      });

      // File size limit: 10MB for images, 5MB for SVG
      const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB
      const MAX_SVG_SIZE = 5 * 1024 * 1024; // 5MB
      
      // Detect file type
      const isSVG = file.type.includes("svg") || file.name.toLowerCase().endsWith(".svg");
      const isImage = file.type.includes("image") && !isSVG;

      if (!isSVG && !isImage) {
        console.error("Invalid file type. Please upload an SVG, PNG, JPG, or JPEG file.");
        toast.error("Invalid file type. Please upload an SVG, PNG, JPG, or JPEG file.");
        return;
      }

      // Check file size
      const maxSize = isSVG ? MAX_SVG_SIZE : MAX_IMAGE_SIZE;
      const maxSizeMB = isSVG ? 5 : 10;
      
      if (file.size > maxSize) {
        const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
        console.error(`File too large: ${fileSizeMB}MB (max: ${maxSizeMB}MB)`);
        toast.error(`File too large (${fileSizeMB}MB). Maximum size is ${maxSizeMB}MB.`);
        return;
      }

      if (isSVG) {
        // Handle SVG files
        const fileSizeKB = (file.size / 1024).toFixed(2);
        console.log(`📁 Processing SVG file: ${file.name} (${fileSizeKB}KB)`);

        const reader = new FileReader();
        reader.onload = async (e) => {
          try {
            const svgContent = e.target?.result as string;

            if (!svgContent || !svgContent.trim()) {
              console.error("Empty or invalid SVG content");
              toast.error("Empty or invalid SVG content");
              return;
            }

            console.log("📄 SVG content loaded, updating state...");

            setState((prev) => {
              if (prev.isImmutable) {
                return prev;
              }

              const newState = {
                ...prev,
                svgContent,
                svgFile: file,
              };

              // Process pixelation with unified config after state update
              setTimeout(() => {
                processPixelation(svgContent, prev.config);
              }, 0);

              return newState;
            });
          } catch (error) {
            console.error("Error reading SVG file:", error);
            toast.error("Failed to process SVG file");
          }
        };

        reader.onerror = () => {
          console.error("Failed to read file");
          toast.error("Failed to read file");
        };

        reader.readAsText(file);
      } else if (isImage) {
        // Handle raster images (PNG, JPG, JPEG)
        const fileSizeKB = (file.size / 1024).toFixed(2);
        console.log(`🖼️ Processing image file: ${file.name} (${fileSizeKB}KB)`);

        setState((prev) => {
          if (prev.isImmutable) {
            return prev;
          }

          // 🎯 ADAPTIVE GRID SIZE: Photos need more detail than icons
          // Automatically set grid size to 40 for raster images (preserves detail)
          // SVG icons work better with 14 (iconic pixel aesthetic)
          const adaptiveConfig = {
            ...prev.config,
            gridSize: 40, // Optimal for photos - balances detail and pixelation
          };
          
          console.log(`📐 Adaptive grid size applied: ${adaptiveConfig.gridSize}x${adaptiveConfig.gridSize} (optimized for photo detail)`);

          // Mark as processing
          const newState = {
            ...prev,
            svgFile: file,
            svgContent: null, // Clear SVG content for image uploads
            isProcessing: true,
            config: adaptiveConfig, // Apply adaptive config immediately
          };

          // Process image pixelation with adaptive config
          setTimeout(async () => {
            try {
              console.log("🚀 Starting image pixelation process with adaptive grid size...");
              const pixelatedData = await pixelateImage(file, adaptiveConfig);
              console.log("✅ Image pixelation completed successfully");
              
              setState((current) => ({
                ...current,
                pixelatedData,
                isProcessing: false,
              }));
            } catch (error) {
              console.error("❌ Image pixelation failed:", error);
              toast.error("Failed to process image");
              setState((current) => ({
                ...current,
                isProcessing: false,
                pixelatedData: null,
              }));
            }
          }, 0);

          return newState;
        });
      }
    },
    [processPixelation],
  );

  // Handle file drop for drag-and-drop
  const handleFileDrop = useCallback(
    (file: File) => {
      // Check if immutable mode is active
      if (state.isImmutable) {
        console.log("🔒 File drop blocked - app is in immutable mode");
        return;
      }

      // Simulate file input event by processing the file directly
      const event = {
        target: {
          files: [file]
        }
      } as any;
      
      handleFileChange(event);
    },
    [state.isImmutable, handleFileChange],
  );

  const handleDownloadSvg = useCallback(() => {
    setState((currentState) => {
      // Block downloads in immutable mode
      if (currentState.isImmutable) {
        console.log("🔒 Download blocked - app is in immutable mode");
        return currentState;
      }

      // If we have pixelated data, download the pixelated version using unified config
      if (currentState.pixelatedData && currentState.config) {
        const pixelatedSvg = convertPixelatedToSVG(
          currentState.pixelatedData,
          currentState.config,
          400,
        );
        const blob = new Blob([pixelatedSvg], {
          type: "image/svg+xml",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "pixelated-icon.svg";
        a.click();
        URL.revokeObjectURL(url);
      }
      // Fallback to original SVG if no pixelated data exists
      else if (currentState.svgContent) {
        const blob = new Blob([currentState.svgContent], {
          type: "image/svg+xml",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "original-icon.svg";
        a.click();
        URL.revokeObjectURL(url);
      }

      // Increment download counter for mission attempts
      setDownloadCount((prev) => prev + 1);
      
      return currentState;
    });
  }, []);

  // Mission Control Container - Now handles tab switching at top level
  function Functions({
    state,
    onUpload,
    onDownloadSvg,
  }: {
    state: AppState;
    onUpload: () => void;
    onDownloadSvg: () => void;
  }) {
    const handleTabChange = (tab: "earth" | "space") => {
      setState((prev) => {
        // Block tab changes in immutable mode
        if (prev.isImmutable) {
          console.log("🔒 Tab change blocked - app is in immutable mode");
          return prev;
        }
        
        console.log(`🌍🚀 Tab changed to: ${tab}`, {
          unifiedConfig: prev.config,
          noRePixelationNeeded: "Same config used by both tabs"
        });
        
        // No need to re-pixelate when switching tabs - same unified config is used!
        // Both tabs work with the same configuration, just different UI controls
        
        return { ...prev, activeTab: tab };
      });
    };

    const handleDownloadCountIncrement = useCallback(() => {
      setState((currentState) => {
        // Block download count changes in immutable mode
        if (currentState.isImmutable) {
          console.log("🔒 Download count increment blocked - app is in immutable mode");
          return currentState;
        }
        
        setDownloadCount((prev) => prev + 1);
        return currentState;
      });
    }, []);

    return (
      <div
        className="absolute content-stretch flex gap-[29px] items-start left-[238.11px] top-[270px] w-[833px] z-10"
        data-name="functions"
      >
        <CanvasArea
          svgContent={state.svgContent}
          svgFile={state.svgFile}
          pixelatedData={state.pixelatedData}
          isProcessing={state.isProcessing}
          onUpload={onUpload}
          onDownloadSvg={onDownloadSvg}
          config={state.config}
          onDownloadCountIncrement={
            handleDownloadCountIncrement
          }
          isImmutable={state.isImmutable}
          onFileDrop={handleFileDrop}
        />
        <div className="w-[370px]">
          {/* MissionControl now works with unified synced config */}
          <MissionControl
            currentConfig={state.config}
            onConfigChange={handleConfigChange}
            onTabChange={handleTabChange}
            activeTab={state.activeTab}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center overflow-hidden relative">
      {/* Animated Space Background - Full Screen */}
      <div className="fixed inset-0 z-0">
        <Space />
      </div>

      {/* App container with auto-rotation capability */}
      <div
        className={`relative flex-shrink-0 z-10 transition-all duration-700 ease-out ${
          shouldAutoRotate
            ? "w-[1280px] h-[720px]" // Keep original dimensions
            : "w-[1280px] h-[720px] -mt-32" // Lifted even higher for optimal positioning
        }`}
        style={{
          transform: shouldAutoRotate
            ? `rotate(90deg) scale(${mobileScale})` // Rotate 90deg and scale dynamically to fit viewport
            : "none",
          transformOrigin: "center center",
        }}
      >
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".svg,image/svg+xml,.png,.jpg,.jpeg,image/png,image/jpeg"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* APP LAYER - Existing functionality */}
        <div data-name="app">
          {/* New ControlBody organism - complete unified base */}
          <ControlBody />

          {/* Functional UI components positioned absolutely to match Figma design */}
          <Functions
            state={state}
            onUpload={handleUpload}
            onDownloadSvg={handleDownloadSvg}
          />
        </div>

        {/* INFO LAYER - Scales with app rotation on mobile, always visible */}
        <div className="absolute left-[81px] top-[57px] w-[1118.35px]">
          <InfoLayer
            downloadCount={downloadCount}
            isSoundEnabled={isSoundEnabled}
            onToggleSound={() =>
              setIsSoundEnabled((prev) => !prev)
            }
            onNavigateToAbout={handleNavigateToAbout}
            onNavigateToHowTo={handleNavigateToHowTo}
          />
        </div>

        {/* IMMUTABLE MODE INDICATOR - Shows when app is locked */}
        {state.isImmutable && (
          <div className="absolute top-[20px] right-[20px] z-50">
            <div className="bg-[#ff4444] text-white px-[12px] py-[6px] rounded-[8px] font-['Orbit:Regular',_sans-serif] text-[11px] font-medium shadow-lg border border-[#ff6666] flex items-center gap-[6px]">
              <div className="w-[8px] h-[8px] bg-white rounded-full animate-pulse" />
              IMMUTABLE MODE
            </div>
          </div>
        )}

        {/* PAGE OVERLAYS - Now inside the rotated container to follow device rotation 🚀 */}
        {state.currentPage === "about" && (
          <AboutPage 
            onClose={handleNavigateToApp} 
            isEntering={state.isPageTransitioning} 
          />
        )}
        {state.currentPage === "howto" && (
          <HowToUsePage 
            onClose={handleNavigateToApp} 
            isEntering={state.isPageTransitioning} 
          />
        )}
      </div>
      
      {/* Toast notifications */}
      <Toaster />
    </div>
  );
}