// Pixelation Engine - Core functionality for the Pixelated Icon Generator

export type PixelShape = 'square' | 'circle' | 'diamond' | 'triangle' | 'hexagon' | 'star';
export type TransparencyMode = 'preserve' | 'replace' | 'remove' | 'checkboard' | 'gradient' | 'smart';
export type PathQuality = 'high_fidelity' | 'balanced' | 'minimal';
export type AmbientAnimation = 'static' | 'glitter_pixel' | 'pulse_breathe' | 'pixel_scanline' | 'electric_flicker' | 'cosmic_drift';

export interface PixelationConfig {
  gridSize: number;
  pixelShape: PixelShape;
  colorPalette: (string | null)[]; // Allow null for empty/cleared colors
  transparencyMode: TransparencyMode;
  backgroundColor?: string;
  // New Space tab specific features
  pathQuality?: PathQuality;
  ambientAnimation?: AmbientAnimation;
  colorCount?: number; // Controls Earth tab's color holder count (1-4)
}

// Preset configurations
export const PRESETS: Record<string, PixelationConfig> = {
  gameboy: {
    gridSize: 14, // Optimized for consistent icon preservation
    pixelShape: 'square',
    colorPalette: ['#9BBB0F', '#8BAC0F', '#306230', '#0F380F'], // 4 authentic Gameboy colors
    transparencyMode: 'preserve',
    backgroundColor: '#9BBB0F'
  },
  monotone: {
    gridSize: 14, // Optimized for consistent icon preservation
    pixelShape: 'square',
    colorPalette: ['#000000', '#FFFFFF'], // 2 colors matching MissionControl
    transparencyMode: 'preserve'
  },
  electric: {
    gridSize: 14, // Optimized for consistent icon preservation
    pixelShape: 'square',
    colorPalette: ['#00FFFF', '#FF00FF', '#FFFF00', '#0000FF'], // 4 electric colors matching MissionControl
    transparencyMode: 'preserve',
    backgroundColor: '#000040'
  },
  alien: {
    gridSize: 14, // Optimized for consistent icon preservation
    pixelShape: 'square',
    colorPalette: ['#00FF00', '#FF0000', '#0000FF', '#FFFF00'], // 4 alien colors matching MissionControl
    transparencyMode: 'preserve',
    backgroundColor: '#001a00'
  }
};

// Generate random surprise configuration
export function generateSurpriseConfig(): PixelationConfig {
  const shapes: PixelShape[] = ['square', 'circle', 'triangle', 'hexagon', 'star'];
  const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
  
  // Generate 2-4 random colors
  const colorCount = 2 + Math.floor(Math.random() * 3); // 2, 3, or 4 colors
  const randomColors: string[] = [];
  
  for (let i = 0; i < colorCount; i++) {
    const hue = Math.floor(Math.random() * 360);
    const saturation = 60 + Math.floor(Math.random() * 40); // 60-100%
    const lightness = 40 + Math.floor(Math.random() * 40); // 40-80%
    randomColors.push(`hsl(${hue}, ${saturation}%, ${lightness}%)`);
  }
  
  // Intelligent transparency mode selection for maximum variation
  const transparencyModes: TransparencyMode[] = ['preserve', 'replace', 'checkboard', 'gradient', 'smart'];
  const randomTransparency = transparencyModes[Math.floor(Math.random() * transparencyModes.length)];
  
  return {
    gridSize: 8 + Math.floor(Math.random() * 36) * 2, // 8-80, even numbers
    pixelShape: randomShape,
    colorPalette: randomColors,
    transparencyMode: randomTransparency,
    backgroundColor: randomColors[Math.floor(Math.random() * randomColors.length)]
  };
}

// Convert hex to RGB
function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return [0, 0, 0];
  
  return [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16)
  ];
}

// Convert HSL to RGB
function hslToRgb(hsl: string): [number, number, number] {
  const match = hsl.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
  if (!match) return [0, 0, 0];
  
  const h = parseInt(match[1]) / 360;
  const s = parseInt(match[2]) / 100;
  const l = parseInt(match[3]) / 100;
  
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
  const m = l - c / 2;
  
  let r = 0, g = 0, b = 0;
  
  if (h < 1/6) { r = c; g = x; b = 0; }
  else if (h < 2/6) { r = x; g = c; b = 0; }
  else if (h < 3/6) { r = 0; g = c; b = x; }
  else if (h < 4/6) { r = 0; g = x; b = c; }
  else if (h < 5/6) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }
  
  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255)
  ];
}

// Parse color string to RGB
function parseColor(color: string): [number, number, number] {
  if (color.startsWith('#')) {
    return hexToRgb(color);
  } else if (color.startsWith('hsl')) {
    return hslToRgb(color);
  }
  return [0, 0, 0];
}

// Calculate color distance
function colorDistance(c1: [number, number, number], c2: [number, number, number]): number {
  return Math.sqrt(
    Math.pow(c1[0] - c2[0], 2) +
    Math.pow(c1[1] - c2[1], 2) +
    Math.pow(c1[2] - c2[2], 2)
  );
}

// Find closest color in palette
function findClosestColor(targetColor: [number, number, number], palette: [number, number, number][]): [number, number, number] {
  let closest = palette[0];
  let minDistance = colorDistance(targetColor, closest);
  
  for (const color of palette) {
    const distance = colorDistance(targetColor, color);
    if (distance < minDistance) {
      minDistance = distance;
      closest = color;
    }
  }
  
  return closest;
}

// Calculate luminance of a color (perceived brightness)
function getColorLuminance(color: [number, number, number]): number {
  return (color[0] * 0.299 + color[1] * 0.587 + color[2] * 0.114) / 255;
}

// Sort palette by luminance (brightest to darkest)
function sortPaletteByLuminance(palette: [number, number, number][]): [number, number, number][] {
  return [...palette].sort((a, b) => getColorLuminance(b) - getColorLuminance(a));
}

// Main pixelation function
export async function pixelateSVG(svgContent: string, config: PixelationConfig): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    // Create a canvas to render the SVG
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }

    // Create an image from the SVG
    const img = new Image();
    const svgBlob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      try {
        // Calculate aspect-ratio-preserving dimensions
        const aspectRatio = img.width / img.height;
        let canvasWidth, canvasHeight;
        
        if (aspectRatio > 1) {
          // Landscape: width is larger
          canvasWidth = config.gridSize;
          canvasHeight = Math.round(config.gridSize / aspectRatio);
        } else {
          // Portrait or square: height is larger or equal
          canvasHeight = config.gridSize;
          canvasWidth = Math.round(config.gridSize * aspectRatio);
        }
        
        // Set canvas size preserving aspect ratio
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        // Clear canvas with background color if specified
        if (config.backgroundColor && config.transparencyMode === 'replace') {
          const bgColor = parseColor(config.backgroundColor);
          ctx.fillStyle = `rgb(${bgColor[0]}, ${bgColor[1]}, ${bgColor[2]})`;
          ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        }

        // Draw the SVG scaled to fit the grid with preserved aspect ratio
        ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);

        // Get image data
        const imageData = ctx.getImageData(0, 0, canvasWidth, canvasHeight);
        const data = imageData.data;

        // Parse palette colors - filter out null values
        const palette = config.colorPalette
          .filter((color): color is string => color !== null && color !== undefined)
          .map(parseColor);

        // Enhanced pixelation with spatial variation for multi-color palettes
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          // Calculate pixel position for enhanced transparency handling
          const pixelIndex = i / 4;
          const x = pixelIndex % canvasWidth;
          const y = Math.floor(pixelIndex / canvasWidth);

          // Enhanced transparency handling with intelligent modes
          // Handle completely transparent pixels first
          if (a === 0) {
            switch (config.transparencyMode) {
              case 'preserve':
                // Keep transparent
                continue;
                
              case 'replace':
                if (config.backgroundColor) {
                  // Replace with background color
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = 255;
                  continue;
                }
                break;
                
              case 'remove':
                // Make completely transparent
                data[i + 3] = 0;
                continue;
                
              case 'checkboard':
                // Create checkboard pattern for transparency
                const isCheckerSquare = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0;
                if (isCheckerSquare && config.backgroundColor) {
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = 255;
                } else {
                  data[i + 3] = 0; // Keep transparent in alternating squares
                }
                continue;
                
              case 'gradient':
                // Apply gradient transparency based on position
                const normalizedX = x / config.gridSize;
                const gradientAlpha = Math.floor(normalizedX * 255);
                if (config.backgroundColor) {
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = gradientAlpha;
                } else {
                  data[i + 3] = gradientAlpha;
                }
                continue;
                
              case 'smart':
                // Intelligent transparency based on position and palette
                const centerDistance = Math.sqrt(
                  Math.pow((x - config.gridSize/2), 2) + 
                  Math.pow((y - config.gridSize/2), 2)
                ) / (config.gridSize/2);
                
                if (centerDistance > 0.8 && config.backgroundColor) {
                  // Outer edges get background color
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = 180; // Semi-transparent
                } else {
                  // Inner area stays transparent for depth
                  data[i + 3] = 0;
                }
                continue;
            }
          }
          
          // Skip pixels that are too transparent to matter (but allow semi-transparent pixels through)
          if (a < 50) {
            continue;
          }

          let targetColor: [number, number, number] = [r, g, b];

          // Enhanced multi-color palette algorithm for better shape preservation
          if (palette.length > 1) {
            // Calculate luminance (perceived brightness) of the original pixel
            const luminance = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
            
            // For 4-color palettes, use balanced luminance distribution for better color variety
            if (palette.length === 4) {
              // Sort palette by luminance to ensure consistent light-to-dark mapping
              const sortedPalette = sortPaletteByLuminance(palette);
              
              // More balanced distribution to ensure all 4 colors appear prominently
              let paletteIndex: number;
              if (luminance < 0.15) {
                paletteIndex = 3; // Darkest color for deepest shadows (reduced from 0.25)
              } else if (luminance < 0.4) {
                paletteIndex = 2; // Dark-medium color for depth (reduced from 0.5)
              } else if (luminance < 0.7) {
                paletteIndex = 1; // Light-medium color for highlights (reduced from 0.75)
              } else {
                paletteIndex = 0; // Lightest color for bright areas (unchanged)
              }
              targetColor = sortedPalette[paletteIndex];
            } else if (palette.length === 3) {
              // For 3-color palettes, sort by luminance and use balanced tertiary distribution
              const sortedPalette = sortPaletteByLuminance(palette);
              // More balanced distribution for 3 colors
              let paletteIndex: number;
              if (luminance < 0.33) {
                paletteIndex = 2; // Darkest
              } else if (luminance < 0.66) {
                paletteIndex = 1; // Medium
              } else {
                paletteIndex = 0; // Brightest
              }
              targetColor = sortedPalette[paletteIndex];
            } else if (palette.length === 2) {
              // For 2-color palettes (monotone), sort by luminance for consistent light/dark mapping
              const sortedPalette = sortPaletteByLuminance(palette);
              const threshold = 0.45; // Optimized threshold for natural black/white distribution
              const paletteIndex = luminance < threshold ? 1 : 0; // dark -> darkest color, bright -> brightest color
              targetColor = sortedPalette[paletteIndex];
            } else {
              // Fallback to closest color matching
              targetColor = findClosestColor([r, g, b], palette);
            }
          } else {
            // Single color palette - find closest match
            targetColor = findClosestColor([r, g, b], palette);
          }

          // Apply the selected color
          data[i] = targetColor[0];
          data[i + 1] = targetColor[1];
          data[i + 2] = targetColor[2];
          // Preserve original alpha for better edge quality, except when explicitly replacing
          if (config.transparencyMode === 'preserve') {
            // Keep original alpha exactly as is
            data[i + 3] = a;
          } else {
            // For other transparency modes, ensure visible pixels are fully opaque
            data[i + 3] = Math.max(a, 200); // Boost semi-transparent pixels to be more visible
          }
        }

        URL.revokeObjectURL(url);
        resolve(imageData);
      } catch (error) {
        URL.revokeObjectURL(url);
        reject(error);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load SVG'));
    };

    img.src = url;
  });
}

// Pixelate raster images (PNG, JPG, JPEG)
export async function pixelateImage(imageFile: File, config: PixelationConfig): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    // Create a canvas to render the image
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reject(new Error('Could not get canvas context'));
      return;
    }

    // Create an image from the file
    const img = new Image();
    const url = URL.createObjectURL(imageFile);

    img.onload = () => {
      try {
        // Check image dimensions - warn if extremely large but don't reject
        const MAX_DIMENSION = 8192; // Browser canvas limit is often 16384, but we'll be conservative
        if (img.width > MAX_DIMENSION || img.height > MAX_DIMENSION) {
          console.warn(`⚠️ Image dimensions (${img.width}x${img.height}) exceed recommended maximum (${MAX_DIMENSION}x${MAX_DIMENSION}). Processing may be slow.`);
        }
        
        // Calculate aspect-ratio-preserving dimensions
        const aspectRatio = img.width / img.height;
        let canvasWidth, canvasHeight;
        
        if (aspectRatio > 1) {
          // Landscape: width is larger
          canvasWidth = config.gridSize;
          canvasHeight = Math.round(config.gridSize / aspectRatio);
        } else {
          // Portrait or square: height is larger or equal
          canvasHeight = config.gridSize;
          canvasWidth = Math.round(config.gridSize * aspectRatio);
        }
        
        // Set canvas size preserving aspect ratio
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        
        console.log(`📐 Image loaded: ${img.width}x${img.height}px, scaling to ${canvasWidth}x${canvasHeight}px grid (aspect ratio: ${aspectRatio.toFixed(2)})`);

        // Clear canvas with background color if specified
        if (config.backgroundColor && config.transparencyMode === 'replace') {
          const bgColor = parseColor(config.backgroundColor);
          ctx.fillStyle = `rgb(${bgColor[0]}, ${bgColor[1]}, ${bgColor[2]})`;
          ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        }

        // Draw the image scaled to fit the grid with preserved aspect ratio
        ctx.drawImage(img, 0, 0, canvasWidth, canvasHeight);

        // Get image data
        const imageData = ctx.getImageData(0, 0, canvasWidth, canvasHeight);
        const data = imageData.data;

        // Parse palette colors - filter out null values
        const palette = config.colorPalette
          .filter((color): color is string => color !== null && color !== undefined)
          .map(parseColor);

        // Enhanced pixelation with spatial variation for multi-color palettes
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];

          // Calculate pixel position for enhanced transparency handling
          const pixelIndex = i / 4;
          const x = pixelIndex % canvasWidth;
          const y = Math.floor(pixelIndex / canvasWidth);

          // Enhanced transparency handling with intelligent modes
          // Handle completely transparent pixels first
          if (a === 0) {
            switch (config.transparencyMode) {
              case 'preserve':
                // Keep transparent
                continue;
                
              case 'replace':
                if (config.backgroundColor) {
                  // Replace with background color
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = 255;
                  continue;
                }
                break;
                
              case 'remove':
                // Make completely transparent
                data[i + 3] = 0;
                continue;
                
              case 'checkboard':
                // Create checkboard pattern for transparency
                const isCheckerSquare = (Math.floor(x / 2) + Math.floor(y / 2)) % 2 === 0;
                if (isCheckerSquare && config.backgroundColor) {
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = 255;
                } else {
                  data[i + 3] = 0; // Keep transparent in alternating squares
                }
                continue;
                
              case 'gradient':
                // Apply gradient transparency based on position
                const normalizedX = x / config.gridSize;
                const gradientAlpha = Math.floor(normalizedX * 255);
                if (config.backgroundColor) {
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = gradientAlpha;
                } else {
                  data[i + 3] = gradientAlpha;
                }
                continue;
                
              case 'smart':
                // Intelligent transparency based on position and palette
                const centerDistance = Math.sqrt(
                  Math.pow((x - config.gridSize/2), 2) + 
                  Math.pow((y - config.gridSize/2), 2)
                ) / (config.gridSize/2);
                
                if (centerDistance > 0.8 && config.backgroundColor) {
                  // Outer edges get background color
                  const bgColor = parseColor(config.backgroundColor);
                  data[i] = bgColor[0];
                  data[i + 1] = bgColor[1];
                  data[i + 2] = bgColor[2];
                  data[i + 3] = 180; // Semi-transparent
                } else {
                  // Inner area stays transparent for depth
                  data[i + 3] = 0;
                }
                continue;
            }
          }
          
          // Skip pixels that are too transparent to matter (but allow semi-transparent pixels through)
          if (a < 50) {
            continue;
          }

          let targetColor: [number, number, number] = [r, g, b];

          // Enhanced multi-color palette algorithm for better shape preservation
          if (palette.length > 1) {
            // Calculate luminance (perceived brightness) of the original pixel
            const luminance = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
            
            // For 4-color palettes, use balanced luminance distribution for better color variety
            if (palette.length === 4) {
              // Sort palette by luminance to ensure consistent light-to-dark mapping
              const sortedPalette = sortPaletteByLuminance(palette);
              
              // More balanced distribution to ensure all 4 colors appear prominently
              let paletteIndex: number;
              if (luminance < 0.15) {
                paletteIndex = 3; // Darkest color for deepest shadows
              } else if (luminance < 0.4) {
                paletteIndex = 2; // Mid-dark color
              } else if (luminance < 0.7) {
                paletteIndex = 1; // Mid-light color
              } else {
                paletteIndex = 0; // Brightest color for highlights
              }
              
              targetColor = sortedPalette[paletteIndex];
            } else if (palette.length === 3) {
              // For 3-color palettes, sort by luminance and use balanced tertiary distribution
              const sortedPalette = sortPaletteByLuminance(palette);
              // More balanced distribution for 3 colors
              let paletteIndex: number;
              if (luminance < 0.33) {
                paletteIndex = 2; // Darkest
              } else if (luminance < 0.66) {
                paletteIndex = 1; // Medium
              } else {
                paletteIndex = 0; // Brightest
              }
              targetColor = sortedPalette[paletteIndex];
            } else if (palette.length === 2) {
              // For 2-color palettes (monotone), sort by luminance for consistent light/dark mapping
              const sortedPalette = sortPaletteByLuminance(palette);
              const threshold = 0.45; // Optimized threshold for natural black/white distribution
              const paletteIndex = luminance < threshold ? 1 : 0; // dark -> darkest color, bright -> brightest color
              targetColor = sortedPalette[paletteIndex];
            } else {
              // Fallback to closest color matching
              targetColor = findClosestColor([r, g, b], palette);
            }
          } else if (palette.length === 1) {
            targetColor = palette[0];
          }

          // Apply the selected color
          data[i] = targetColor[0];
          data[i + 1] = targetColor[1];
          data[i + 2] = targetColor[2];
          // Preserve original alpha for better edge quality, except when explicitly replacing
          if (config.transparencyMode === 'preserve') {
            // Keep original alpha exactly as is
            data[i + 3] = a;
          } else {
            // For other transparency modes, ensure visible pixels are fully opaque
            data[i + 3] = Math.max(a, 200); // Boost semi-transparent pixels to be more visible
          }
        }

        URL.revokeObjectURL(url);
        resolve(imageData);
      } catch (error) {
        URL.revokeObjectURL(url);
        reject(error);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };

    img.src = url;
  });
}

// Render pixelated data with custom shapes
export function renderPixelatedCanvas(
  pixelatedData: ImageData,
  config: PixelationConfig,
  targetSize: number = 400
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get canvas context');

  // Calculate aspect ratio from the actual ImageData dimensions
  const dataWidth = pixelatedData.width;
  const dataHeight = pixelatedData.height;
  const aspectRatio = dataWidth / dataHeight;
  
  // Calculate canvas size preserving aspect ratio
  let canvasWidth, canvasHeight;
  if (aspectRatio > 1) {
    // Landscape
    canvasWidth = targetSize;
    canvasHeight = Math.round(targetSize / aspectRatio);
  } else {
    // Portrait or square
    canvasHeight = targetSize;
    canvasWidth = Math.round(targetSize * aspectRatio);
  }
  
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  const pixelSizeX = canvasWidth / dataWidth;
  const pixelSizeY = canvasHeight / dataHeight;
  const data = pixelatedData.data;

  // Clear canvas
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  // Draw each pixel with the specified shape
  for (let y = 0; y < dataHeight; y++) {
    for (let x = 0; x < dataWidth; x++) {
      const i = (y * dataWidth + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];

      if (a === 0) continue; // Skip transparent pixels

      const pixelX = x * pixelSizeX;
      const pixelY = y * pixelSizeY;
      const centerX = pixelX + pixelSizeX / 2;
      const centerY = pixelY + pixelSizeY / 2;

      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${a / 255})`;

      // Draw different shapes based on config
      switch (config.pixelShape) {
        case 'square':
          ctx.fillRect(pixelX, pixelY, pixelSizeX, pixelSizeY);
          break;

        case 'circle':
          ctx.beginPath();
          ctx.arc(centerX, centerY, Math.min(pixelSizeX, pixelSizeY) / 2, 0, Math.PI * 2);
          ctx.fill();
          break;

        case 'diamond':
          ctx.beginPath();
          ctx.moveTo(centerX, pixelY);
          ctx.lineTo(pixelX + pixelSizeX, centerY);
          ctx.lineTo(centerX, pixelY + pixelSizeY);
          ctx.lineTo(pixelX, centerY);
          ctx.closePath();
          ctx.fill();
          break;

        case 'triangle':
          ctx.beginPath();
          ctx.moveTo(centerX, pixelY);
          ctx.lineTo(pixelX + pixelSizeX, pixelY + pixelSizeY);
          ctx.lineTo(pixelX, pixelY + pixelSizeY);
          ctx.closePath();
          ctx.fill();
          break;

        case 'hexagon':
          const radius = Math.min(pixelSizeX, pixelSizeY) / 2;
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const hx = centerX + radius * Math.cos(angle);
            const hy = centerY + radius * Math.sin(angle);
            if (i === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.fill();
          break;

        case 'star':
          const outerRadius = Math.min(pixelSizeX, pixelSizeY) / 2;
          const innerRadius = outerRadius * 0.4;
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const angle = (Math.PI / 5) * i;
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const sx = centerX + radius * Math.cos(angle - Math.PI / 2);
            const sy = centerY + radius * Math.sin(angle - Math.PI / 2);
            if (i === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.closePath();
          ctx.fill();
          break;

        default:
          ctx.fillRect(pixelX, pixelY, pixelSize, pixelSize);
      }
    }
  }

  return canvas;
}

// Helper function to format numbers based on path quality
function formatNumber(num: number, quality: PathQuality): string {
  switch (quality) {
    case 'high_fidelity':
      // Maximum precision - 3 decimal places
      return num.toFixed(3);
    case 'balanced':
      // Good balance - 2 decimal places
      return num.toFixed(2);
    case 'minimal':
      // Minimum precision - round to integer or 1 decimal
      return num % 1 === 0 ? num.toFixed(0) : num.toFixed(1);
    default:
      return num.toFixed(2);
  }
}

// Convert pixelated ImageData back to SVG format
export function convertPixelatedToSVG(
  pixelatedData: ImageData,
  config: PixelationConfig,
  targetSize: number = 400
): string {
  const data = pixelatedData.data;
  
  // Use actual ImageData dimensions to preserve aspect ratio
  const dataWidth = pixelatedData.width;
  const dataHeight = pixelatedData.height;
  const aspectRatio = dataWidth / dataHeight;
  
  // Calculate SVG size preserving aspect ratio
  let svgWidth, svgHeight;
  if (aspectRatio > 1) {
    // Landscape
    svgWidth = targetSize;
    svgHeight = Math.round(targetSize / aspectRatio);
  } else {
    // Portrait or square
    svgHeight = targetSize;
    svgWidth = Math.round(targetSize * aspectRatio);
  }
  
  const pixelSizeX = svgWidth / dataWidth;
  const pixelSizeY = svgHeight / dataHeight;
  const svgElements: string[] = [];
  const quality = config.pathQuality || 'balanced';

  // Generate animation styles based on config
  const animationStyles = generateAnimationStyles(config.ambientAnimation || 'static');

  // Generate SVG shapes for each pixel
  for (let y = 0; y < dataHeight; y++) {
    for (let x = 0; x < dataWidth; x++) {
      const i = (y * dataWidth + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];

      if (a === 0) continue; // Skip transparent pixels

      const pixelX = x * pixelSizeX;
      const pixelY = y * pixelSizeY;
      const centerX = pixelX + pixelSizeX / 2;
      const centerY = pixelY + pixelSizeY / 2;
      const fillColor = `rgba(${r}, ${g}, ${b}, ${a / 255})`;

      // Get animation class for this pixel (if animations enabled)
      const animationClass = getAnimationClass(config.ambientAnimation || 'static', x, y, dataWidth);

      // Format coordinates based on path quality
      const fx = (val: number) => formatNumber(val, quality);
      const fy = (val: number) => formatNumber(val, quality);

      // Create SVG element based on pixel shape
      switch (config.pixelShape) {
        case 'square':
          svgElements.push(
            `<rect x="${fx(pixelX)}" y="${fy(pixelY)}" width="${fx(pixelSizeX)}" height="${fy(pixelSizeY)}" fill="${fillColor}" ${animationClass ? `class="${animationClass}"` : ''} />`
          );
          break;

        case 'circle':
          const circleRadius = Math.min(pixelSizeX, pixelSizeY) / 2;
          svgElements.push(
            `<circle cx="${fx(centerX)}" cy="${fy(centerY)}" r="${fx(circleRadius)}" fill="${fillColor}" ${animationClass ? `class="${animationClass}"` : ''} />`
          );
          break;

        case 'diamond':
          const diamondPath = `M ${fx(centerX)} ${fy(pixelY)} L ${fx(pixelX + pixelSizeX)} ${fy(centerY)} L ${fx(centerX)} ${fy(pixelY + pixelSizeY)} L ${fx(pixelX)} ${fy(centerY)} Z`;
          svgElements.push(
            `<path d="${diamondPath}" fill="${fillColor}" ${animationClass ? `class="${animationClass}"` : ''} />`
          );
          break;

        case 'triangle':
          const trianglePath = `M ${fx(centerX)} ${fy(pixelY)} L ${fx(pixelX + pixelSizeX)} ${fy(pixelY + pixelSizeY)} L ${fx(pixelX)} ${fy(pixelY + pixelSizeY)} Z`;
          svgElements.push(
            `<path d="${trianglePath}" fill="${fillColor}" ${animationClass ? `class="${animationClass}"` : ''} />`
          );
          break;

        case 'hexagon':
          const hexRadius = Math.min(pixelSizeX, pixelSizeY) / 2;
          const hexPoints: string[] = [];
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i;
            const hx = centerX + hexRadius * Math.cos(angle);
            const hy = centerY + hexRadius * Math.sin(angle);
            hexPoints.push(`${fx(hx)},${fy(hy)}`);
          }
          svgElements.push(
            `<polygon points="${hexPoints.join(' ')}" fill="${fillColor}" ${animationClass ? `class="${animationClass}"` : ''} />`
          );
          break;

        case 'star':
          const starOuterRadius = Math.min(pixelSizeX, pixelSizeY) / 2;
          const starInnerRadius = starOuterRadius * 0.4;
          const starPoints: string[] = [];
          for (let i = 0; i < 10; i++) {
            const angle = (Math.PI / 5) * i;
            const starRadius = i % 2 === 0 ? starOuterRadius : starInnerRadius;
            const sx = centerX + starRadius * Math.cos(angle - Math.PI / 2);
            const sy = centerY + starRadius * Math.sin(angle - Math.PI / 2);
            starPoints.push(`${fx(sx)},${fy(sy)}`);
          }
          svgElements.push(
            `<polygon points="${starPoints.join(' ')}" fill="${fillColor}" ${animationClass ? `class="${animationClass}"` : ''} />`
          );
          break;

        default:
          svgElements.push(
            `<rect x="${fx(pixelX)}" y="${fy(pixelY)}" width="${fx(pixelSizeX)}" height="${fy(pixelSizeY)}" fill="${fillColor}" ${animationClass ? `class="${animationClass}"` : ''} />`
          );
      }
    }
  }

  // Generate complete SVG with animation styles if applicable
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg">
  ${animationStyles ? `<style>${animationStyles}</style>` : ''}
  ${svgElements.join('\n  ')}
</svg>`;
}

// Helper function to generate animation class for a pixel based on position
function getAnimationClass(animation: AmbientAnimation, x: number, y: number, gridSize: number): string | null {
  if (animation === 'static') return null;

  // Different animations use different pixel selection strategies
  switch (animation) {
    case 'glitter_pixel':
      // Random pixels glitter - use deterministic randomness based on position
      const glitterChance = ((x * 7 + y * 13) % 100) / 100;
      if (glitterChance < 0.15) return 'glitter'; // 15% of pixels glitter
      return null;

    case 'pulse_breathe':
      // All pixels pulse together
      return 'pulse';

    case 'pixel_scanline':
      // Scanline effect - different rows animate with delays
      return `scanline-row-${y % 5}`; // 5 different delay groups

    case 'electric_flicker':
      // Random pixels flicker - use deterministic randomness
      const flickerChance = ((x * 11 + y * 17) % 100) / 100;
      if (flickerChance < 0.2) return 'flicker'; // 20% of pixels flicker
      return null;

    case 'cosmic_drift':
      // Pixels drift in waves based on position
      const driftGroup = (x + y) % 4;
      return `drift-${driftGroup}`;

    default:
      return null;
  }
}

// Helper function to generate CSS animation styles
function generateAnimationStyles(animation: AmbientAnimation): string | null {
  if (animation === 'static') return null;

  switch (animation) {
    case 'glitter_pixel':
      return `
    @keyframes glitter {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; transform: scale(1.1); }
    }
    .glitter {
      animation: glitter 2s ease-in-out infinite;
      transform-origin: center;
      transform-box: fill-box;
    }`;

    case 'pulse_breathe':
      return `
    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.7; transform: scale(0.95); }
    }
    .pulse {
      animation: pulse 3s ease-in-out infinite;
      transform-origin: center;
      transform-box: fill-box;
    }`;

    case 'pixel_scanline':
      return `
    @keyframes scanline {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .scanline-row-0 { animation: scanline 2s ease-in-out infinite; animation-delay: 0s; }
    .scanline-row-1 { animation: scanline 2s ease-in-out infinite; animation-delay: 0.4s; }
    .scanline-row-2 { animation: scanline 2s ease-in-out infinite; animation-delay: 0.8s; }
    .scanline-row-3 { animation: scanline 2s ease-in-out infinite; animation-delay: 1.2s; }
    .scanline-row-4 { animation: scanline 2s ease-in-out infinite; animation-delay: 1.6s; }`;

    case 'electric_flicker':
      return `
    @keyframes flicker {
      0%, 100% { opacity: 1; }
      25% { opacity: 0.4; }
      50% { opacity: 1; }
      75% { opacity: 0.6; }
    }
    .flicker {
      animation: flicker 0.15s ease-in-out infinite;
    }`;

    case 'cosmic_drift':
      return `
    @keyframes drift {
      0%, 100% { transform: translate(0, 0); opacity: 1; }
      50% { transform: translate(2px, -2px); opacity: 0.8; }
    }
    .drift-0 { animation: drift 4s ease-in-out infinite; animation-delay: 0s; transform-box: fill-box; }
    .drift-1 { animation: drift 4s ease-in-out infinite; animation-delay: 1s; transform-box: fill-box; }
    .drift-2 { animation: drift 4s ease-in-out infinite; animation-delay: 2s; transform-box: fill-box; }
    .drift-3 { animation: drift 4s ease-in-out infinite; animation-delay: 3s; transform-box: fill-box; }`;

    default:
      return null;
  }
}