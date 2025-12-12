

export enum ThemeMode {
  CLASSIC = 'CLASSIC',
  DYNAMIC = 'DYNAMIC',
}

export enum AppView {
  HOME = 'HOME',
  GENERATOR = 'GENERATOR',
  PALETTE_BUILDER = 'PALETTE_BUILDER',
  GRADIENT = 'GRADIENT',
  GALLERY = 'GALLERY',
  IMAGE_EXTRACTOR = 'IMAGE_EXTRACTOR',
  CONTRAST_CHECKER = 'CONTRAST_CHECKER',
  CONVERTER = 'CONVERTER',
  HARMONY = 'HARMONY',
  STARTER_KITS = 'STARTER_KITS',
  BACKGROUND = 'BACKGROUND',
  BLEND = 'BLEND',
  COLORIZER = 'COLORIZER',
  TAILWIND = 'TAILWIND',
  // New Tools
  COLOR_BOT = 'COLOR_BOT',
  VISUALIZER = 'VISUALIZER',
  SVG_RECOLOR = 'SVG_RECOLOR',
  LIST_COLORS = 'LIST_COLORS',
  LIST_GRADIENTS = 'LIST_GRADIENTS',
  IMAGE_CONVERTER = 'IMAGE_CONVERTER',
  COLLAGE = 'COLLAGE',
  FONTS = 'FONTS',
  // Admin / App
  SETTINGS = 'SETTINGS',
  COLLECTIONS = 'COLLECTIONS',
  // Company Pages
  ABOUT = 'ABOUT',
  CAREERS = 'CAREERS',
  PRIVACY = 'PRIVACY',
  TERMS = 'TERMS'
}

export interface Palette {
  id?: string;
  name: string;
  description: string;
  colors: string[];
  tags?: string[];
  likes?: number;
  createdAt?: number;
}

export interface ColorGradient {
  start: string;
  end: string;
  angle: number;
}

export interface GeneratedPaletteResponse {
  paletteName: string;
  description: string;
  colors: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text?: string;
  image?: string; // base64 data url
  audio?: string; // base64 data url
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export type Language = 'en' | 'ar' | 'fr' | 'de' | 'ru' | 'it' | 'zh' | 'hi' | 'es';

export const SUPPORTED_LANGUAGES: { code: Language; name: string; ttsCode: string }[] = [
  { code: 'en', name: 'English', ttsCode: 'en-US' },
  { code: 'ar', name: 'Arabic', ttsCode: 'ar-SA' },
  { code: 'fr', name: 'French', ttsCode: 'fr-FR' },
  { code: 'de', name: 'German', ttsCode: 'de-DE' },
  { code: 'ru', name: 'Russian', ttsCode: 'ru-RU' },
  { code: 'it', name: 'Italian', ttsCode: 'it-IT' },
  { code: 'zh', name: 'Chinese', ttsCode: 'zh-CN' },
  { code: 'hi', name: 'Hindi', ttsCode: 'hi-IN' },
  { code: 'es', name: 'Spanish', ttsCode: 'es-ES' },
];