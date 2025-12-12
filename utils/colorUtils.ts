
// Color Conversion and Calculation Utilities

export interface RGB { r: number; g: number; b: number; }
export interface HSL { h: number; s: number; l: number; }
export interface HSV { h: number; s: number; v: number; }
export interface CMYK { c: number; m: number; y: number; k: number; }
export interface LAB { l: number; a: number; b: number; }
export interface XYZ { x: number; y: number; z: number; }
export interface LCH { l: number; c: number; h: number; }

export interface ColorPoint {
  color: string;
  x: number; // Normalized 0-1
  y: number; // Normalized 0-1
}

// Add simple string hashing for consistent generation
declare global {
    interface String {
        hashCode(): number;
    }
}

if (!String.prototype.hashCode) {
  String.prototype.hashCode = function() {
    let hash = 0, i, chr;
    if (this.length === 0) return hash;
    for (i = 0; i < this.length; i++) {
      chr = this.charCodeAt(i);
      hash = ((hash << 5) - hash) + chr;
      hash |= 0; // Convert to 32bit integer
    }
    return hash;
  };
}

export const hexToRgb = (hex: string): RGB | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

export const hexToHsv = (hex: string): HSV => {
  const rgb = hexToRgb(hex);
  if (!rgb) return { h: 0, s: 0, v: 0 };
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;

  if (max !== min) {
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  
  return { h: Math.round(h * 360), s: Math.round(s * 100), v: Math.round(v * 100) };
};

export const hsvToRgb = (h: number, s: number, v: number): RGB => {
  h = h / 360;
  s = s / 100;
  v = v / 100;
  
  let r = 0, g = 0, b = 0;
  
  const i = Math.floor(h * 6);
  const f = h * 6 - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  
  switch (i % 6) {
    case 0: r = v; g = t; b = p; break;
    case 1: r = q; g = v; b = p; break;
    case 2: r = p; g = v; b = t; break;
    case 3: r = p; g = q; b = v; break;
    case 4: r = t; g = p; b = v; break;
    case 5: r = v; g = p; b = q; break;
  }
  
  return { 
    r: Math.round(r * 255), 
    g: Math.round(g * 255), 
    b: Math.round(b * 255) 
  };
};

export const hsvToHex = (h: number, s: number, v: number): string => {
  const rgb = hsvToRgb(h, s, v);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
};

export const rgbToHsl = (r: number, g: number, b: number): HSL => {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
};

export const hslToRgb = (h: number, s: number, l: number): RGB => {
  h /= 360; s /= 100; l /= 100;
  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
};

export const rgbToCmyk = (r: number, g: number, b: number): CMYK => {
  let c = 1 - (r / 255);
  let m = 1 - (g / 255);
  let y = 1 - (b / 255);
  let k = Math.min(c, Math.min(m, y));

  c = (c - k) / (1 - k) || 0;
  m = (m - k) / (1 - k) || 0;
  y = (y - k) / (1 - k) || 0;

  return {
    c: Math.round(c * 100),
    m: Math.round(m * 100),
    y: Math.round(y * 100),
    k: Math.round(k * 100)
  };
};

export const rgbToLab = (r: number, g: number, b: number): LAB => {
  let r1 = r / 255, g1 = g / 255, b1 = b / 255;
  r1 = (r1 > 0.04045) ? Math.pow((r1 + 0.055) / 1.055, 2.4) : r1 / 12.92;
  g1 = (g1 > 0.04045) ? Math.pow((g1 + 0.055) / 1.055, 2.4) : g1 / 12.92;
  b1 = (b1 > 0.04045) ? Math.pow((b1 + 0.055) / 1.055, 2.4) : b1 / 12.92;

  let x = (r1 * 0.4124 + g1 * 0.3576 + b1 * 0.1805) / 0.95047;
  let y = (r1 * 0.2126 + g1 * 0.7152 + b1 * 0.0722) / 1.00000;
  let z = (r1 * 0.0193 + g1 * 0.1192 + b1 * 0.9505) / 1.08883;

  x = (x > 0.008856) ? Math.pow(x, 1/3) : (7.787 * x) + 16/116;
  y = (y > 0.008856) ? Math.pow(y, 1/3) : (7.787 * y) + 16/116;
  z = (z > 0.008856) ? Math.pow(z, 1/3) : (7.787 * z) + 16/116;

  return {
    l: Math.round((116 * y) - 16),
    a: Math.round(500 * (x - y)),
    b: Math.round(200 * (y - z))
  };
};

export const hexToLab = (hex: string): LAB => {
    const rgb = hexToRgb(hex);
    if (!rgb) return { l: 0, a: 0, b: 0 };
    return rgbToLab(rgb.r, rgb.g, rgb.b);
};

// Simple Color Namer approximation
export const getColorName = (hex: string): string => {
    const hsl = rgbToHsl(
        hexToRgb(hex)?.r || 0,
        hexToRgb(hex)?.g || 0,
        hexToRgb(hex)?.b || 0
    );
    
    const h = hsl.h;
    const s = hsl.s;
    const l = hsl.l;

    if (l < 10) return "Black";
    if (l > 90) return "White";
    if (s < 10) return "Gray";

    let hueName = "Color";
    if (h >= 0 && h < 30) hueName = "Red";
    else if (h >= 30 && h < 60) hueName = "Orange";
    else if (h >= 60 && h < 90) hueName = "Yellow";
    else if (h >= 90 && h < 150) hueName = "Green";
    else if (h >= 150 && h < 210) hueName = "Cyan";
    else if (h >= 210 && h < 270) hueName = "Blue";
    else if (h >= 270 && h < 330) hueName = "Magenta";
    else hueName = "Rose";

    if (l < 30) return `Dark ${hueName}`;
    if (l > 70) return `Light ${hueName}`;
    return hueName;
};

export const rgbToXyz = (r: number, g: number, b: number): XYZ => {
  let r1 = r / 255;
  let g1 = g / 255;
  let b1 = b / 255;

  r1 = (r1 > 0.04045) ? Math.pow((r1 + 0.055) / 1.055, 2.4) : r1 / 12.92;
  g1 = (g1 > 0.04045) ? Math.pow((g1 + 0.055) / 1.055, 2.4) : g1 / 12.92;
  b1 = (b1 > 0.04045) ? Math.pow((b1 + 0.055) / 1.055, 2.4) : b1 / 12.92;

  const x = (r1 * 0.4124 + g1 * 0.3576 + b1 * 0.1805) * 100;
  const y = (r1 * 0.2126 + g1 * 0.7152 + b1 * 0.0722) * 100;
  const z = (r1 * 0.0193 + g1 * 0.1192 + b1 * 0.9505) * 100;

  return { x: Math.round(x), y: Math.round(y), z: Math.round(z) };
};

export const hexToXyz = (hex: string): XYZ => {
    const rgb = hexToRgb(hex);
    if (!rgb) return { x: 0, y: 0, z: 0 };
    return rgbToXyz(rgb.r, rgb.g, rgb.b);
};

export const labToLch = (l: number, a: number, b: number): LCH => {
    const c = Math.sqrt(a * a + b * b);
    let h = Math.atan2(b, a) * 180 / Math.PI;
    if (h < 0) h += 360;
    return { l: Math.round(l), c: Math.round(c), h: Math.round(h) };
};

export const interpolateColor = (color1: string, color2: string, factor: number): string => {
  const c1 = hexToRgb(color1);
  const c2 = hexToRgb(color2);
  if (!c1 || !c2) return color1;

  const r = Math.round(c1.r + factor * (c2.r - c1.r));
  const g = Math.round(c1.g + factor * (c2.g - c1.g));
  const b = Math.round(c1.b + factor * (c2.b - c1.b));

  return rgbToHex(r, g, b);
};

// Accessibility / Contrast
const getLuminance = (r: number, g: number, b: number) => {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
};

export const getContrastRatio = (color1: string, color2: string): number => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  if (!rgb1 || !rgb2) return 0;

  const l1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const l2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return parseFloat(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
};

export const getWCAGRating = (ratio: number) => {
    return {
        aaNormal: ratio >= 4.5 ? 'PASS' : 'FAIL',
        aaLarge: ratio >= 3 ? 'PASS' : 'FAIL',
        aaaNormal: ratio >= 7 ? 'PASS' : 'FAIL',
        aaaLarge: ratio >= 4.5 ? 'PASS' : 'FAIL'
    };
};

// Harmony Generation
export const generateHarmonies = (baseHex: string) => {
    const rgb = hexToRgb(baseHex);
    if (!rgb) return null;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);

    const hslToHex = (h: number, s: number, l: number) => {
        const r = hslToRgb((h + 360) % 360, s, l);
        return rgbToHex(r.r, r.g, r.b);
    };

    return {
        complementary: [baseHex, hslToHex(hsl.h + 180, hsl.s, hsl.l)],
        analogous: [
            hslToHex(hsl.h - 30, hsl.s, hsl.l),
            baseHex,
            hslToHex(hsl.h + 30, hsl.s, hsl.l)
        ],
        triadic: [
            baseHex,
            hslToHex(hsl.h + 120, hsl.s, hsl.l),
            hslToHex(hsl.h + 240, hsl.s, hsl.l)
        ],
        tetradic: [
            baseHex,
            hslToHex(hsl.h + 90, hsl.s, hsl.l),
            hslToHex(hsl.h + 180, hsl.s, hsl.l),
            hslToHex(hsl.h + 270, hsl.s, hsl.l)
        ],
        splitComplementary: [
            baseHex,
            hslToHex(hsl.h + 150, hsl.s, hsl.l),
            hslToHex(hsl.h + 210, hsl.s, hsl.l)
        ],
        monochromatic: [
             hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 40)),
             hslToHex(hsl.h, hsl.s, Math.max(0, hsl.l - 20)),
             baseHex,
             hslToHex(hsl.h, hsl.s, Math.min(100, hsl.l + 20)),
             hslToHex(hsl.h, hsl.s, Math.min(100, hsl.l + 40))
        ]
    };
};

export const generateTintsAndShades = (hex: string) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return [];
    
    const shades = [];
    const tints = [];
    
    // Shades (Mix with Black)
    for (let i = 1; i <= 5; i++) {
        const factor = i * 0.15;
        shades.push(rgbToHex(
            Math.round(rgb.r * (1 - factor)),
            Math.round(rgb.g * (1 - factor)),
            Math.round(rgb.b * (1 - factor))
        ));
    }
    
    // Tints (Mix with White)
    for (let i = 1; i <= 5; i++) {
        const factor = i * 0.15;
        tints.push(rgbToHex(
            Math.round(rgb.r + (255 - rgb.r) * factor),
            Math.round(rgb.g + (255 - rgb.g) * factor),
            Math.round(rgb.b + (255 - rgb.b) * factor)
        ));
    }
    
    return [...shades.reverse(), hex, ...tints];
};

// Seeded Random for Consistent Palette
const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
};

export const getDailyPalette = () => {
    const now = new Date();
    // Unique seed for every day
    const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    
    // Deterministic random numbers based on seed
    const r1 = seededRandom(seed);
    const r2 = seededRandom(seed + 1);
    const r3 = seededRandom(seed + 2);

    const h = Math.floor(r1 * 360);
    const s = 60 + Math.floor(r2 * 35); // 60-95%
    const l = 45 + Math.floor(r3 * 15); // 45-60%

    // Base color
    const baseHex = hsvToHex(h, s, l);
    
    const rgb = hexToRgb(baseHex)!;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    
    const hslToHexLocal = (h: number, s: number, l: number) => {
        const r = hslToRgb((h + 360) % 360, s, l);
        return rgbToHex(r.r, r.g, r.b);
    };

    // Advanced Palette Strategy for Daily: Split Complementary with deep contrast
    const palette = [
        baseHex, // Main
        hslToHexLocal(hsl.h + 30, hsl.s, hsl.l + 10), // Analogous lighter
        hslToHexLocal(hsl.h + 150, Math.max(0, hsl.s - 20), Math.min(95, hsl.l + 40)), // Split Comp Highlight
        hslToHexLocal(hsl.h + 210, Math.min(100, hsl.s + 10), Math.max(10, hsl.l - 20)), // Split Comp Dark
        hslToHexLocal(hsl.h, 10, 96) // Neutral White/Tint
    ];
    
    const dateOptions: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString('en-US', dateOptions);

    return {
        colors: palette,
        name: `Daily Edition • ${formattedDate}`,
        date: formattedDate
    };
};

export const getHourlyPalette = () => {
    const now = new Date();
    const seed = now.getFullYear() * 1000000 + (now.getMonth() + 1) * 10000 + now.getDate() * 100 + now.getHours();
    
    const h = Math.floor(seededRandom(seed) * 360);
    const s = 60 + Math.floor(seededRandom(seed + 1) * 40); 
    const l = 40 + Math.floor(seededRandom(seed + 2) * 20); 

    const baseHex = hsvToHex(h, s, 90);
    const rgb = hexToRgb(baseHex)!;
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    
    const hslToHexLocal = (h: number, s: number, l: number) => {
        const r = hslToRgb((h + 360) % 360, s, l);
        return rgbToHex(r.r, r.g, r.b);
    };

    const palette = [
        baseHex,
        hslToHexLocal(hsl.h + 20, hsl.s, hsl.l + 10),
        hslToHexLocal(hsl.h + 180, hsl.s - 20, hsl.l + 30),
        hslToHexLocal(hsl.h + 240, hsl.s, hsl.l - 10),
        hslToHexLocal(hsl.h, 10, 95)
    ];
    
    return {
        colors: palette,
        name: `Hour ${now.getHours()}:00 Edition`,
        hour: now.getHours()
    };
};

// Fast Client-Side Generator
export const generateRandomPalette = (count: number = 5) => {
    const palette = [];
    // Pick a random starting hue
    const startHue = Math.floor(Math.random() * 360);
    
    for (let i = 0; i < count; i++) {
        // Vary hue slightly, keep saturation high for vibrancy, vary lightness
        const h = (startHue + (i * (360 / count))) % 360; 
        const s = 70 + Math.random() * 30; // 70-100% Saturation
        const l = 40 + Math.random() * 20; // 40-60% Lightness
        
        const rgb = hslToRgb(h, s, l);
        palette.push(rgbToHex(rgb.r, rgb.g, rgb.b));
    }
    
    return {
        colors: palette,
        name: `Instant Generate • ${new Date().toLocaleTimeString()}`,
        description: "Lightning-fast random generation."
    };
};

export const extractProminentColors = (imageData: ImageData, maxColors: number = 20): ColorPoint[] => {
  const { data, width, height } = imageData;
  const pixelCount = width * height;
  const sampleSize = Math.min(pixelCount, 50000); 
  const step = Math.max(1, Math.floor(pixelCount / sampleSize)) * 4;

  const colorMap = new Map<string, { r: number, g: number, b: number, count: number, sumX: number, sumY: number }>();

  for (let i = 0; i < data.length; i += step) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    if (a < 128) continue;

    const quantization = 24; 
    const rQ = Math.round(r / quantization) * quantization;
    const gQ = Math.round(g / quantization) * quantization;
    const bQ = Math.round(b / quantization) * quantization;
    const key = `${rQ},${gQ},${bQ}`;

    const pixelIndex = i / 4;
    const x = pixelIndex % width;
    const y = Math.floor(pixelIndex / width);

    if (colorMap.has(key)) {
      const entry = colorMap.get(key)!;
      entry.count++;
      entry.sumX += x;
      entry.sumY += y;
    } else {
      colorMap.set(key, { r: rQ, g: gQ, b: bQ, count: 1, sumX: x, sumY: y });
    }
  }

  const sortedColors = Array.from(colorMap.values()).sort((a, b) => b.count - a.count);
  const distinctColors: ColorPoint[] = [];
  const minColorDistance = 60; // Euclidean distance threshold for color uniqueness
  const minSpatialDistance = 0.1; // 10% of image dimension for spatial uniqueness

  for (const c of sortedColors) {
    if (distinctColors.length >= maxColors) break;

    const centroidX = (c.sumX / c.count) / width;
    const centroidY = (c.sumY / c.count) / height;
    const hex = rgbToHex(c.r, c.g, c.b);

    const isDistinctColor = distinctColors.every(p => {
       const pr = parseInt(p.color.slice(1, 3), 16);
       const pg = parseInt(p.color.slice(3, 5), 16);
       const pb = parseInt(p.color.slice(5, 7), 16);
       const dist = Math.sqrt(Math.pow(c.r - pr, 2) + Math.pow(c.g - pg, 2) + Math.pow(c.b - pb, 2));
       return dist > minColorDistance;
    });

    const isDistinctPosition = distinctColors.every(p => {
        const dist = Math.sqrt(Math.pow(centroidX - p.x, 2) + Math.pow(centroidY - p.y, 2));
        return dist > minSpatialDistance;
    });

    if (isDistinctColor && isDistinctPosition) {
      distinctColors.push({
        color: hex,
        x: centroidX,
        y: centroidY
      });
    }
  }

  return distinctColors;
};
