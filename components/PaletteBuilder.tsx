
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  MoreHorizontal, Camera, Sparkles, Grid, Shapes, Contrast, Glasses, Sliders, 
  Undo, Redo, Eye, Share, Save, Menu, X, Layers, Heart, Move, Copy, Info, 
  Lock, Unlock, Plus, Check, Play, History, Image as ImageIcon, Link, 
  Aperture, FileCode, FileJson, Hash, Download, MessageSquare,
  Wand2, Search, Trash2, Palette as PaletteIcon, MousePointer2,
  Maximize, AlertCircle, ArrowRight, Monitor, Smartphone, GripVertical
} from 'lucide-react';
import { Palette as PaletteType, Language, AppView } from '../types';
import { rgbToHex, hslToRgb, getColorName, generateTintsAndShades, getContrastRatio, hexToRgb } from '../utils/colorUtils';

interface PaletteBuilderProps {
  onSavePalette?: (palette: PaletteType) => void;
  language: Language;
  initialPalette?: PaletteType | null;
  onNavigate?: (view: AppView, data?: any) => void;
}

interface ColorCol {
  id: string;
  hex: string;
  name: string;
  locked: boolean;
  liked: boolean;
}

// Exact HEX codes from specification
const DEFAULT_COLORS = [
  { id: '1', hex: '#FFA69E', name: 'Powder Blush', locked: false, liked: false },
  { id: '2', hex: '#FF7E6B', name: 'Salmon', locked: false, liked: false },
  { id: '3', hex: '#8C5E58', name: 'Smoky Rose', locked: true, liked: false }, 
  { id: '4', hex: '#A9F0D1', name: 'Aquamarine', locked: false, liked: false },
  { id: '5', hex: '#FFF7F8', name: 'Snow', locked: false, liked: false }
];

export const PaletteBuilder: React.FC<PaletteBuilderProps> = ({ onSavePalette, language, initialPalette, onNavigate }) => {
  // --- Core State ---
  const [colors, setColors] = useState<ColorCol[]>(DEFAULT_COLORS);
  const [history, setHistory] = useState<ColorCol[][]>([DEFAULT_COLORS]);
  const [historyIndex, setHistoryIndex] = useState(0);
  
  // Interaction States
  const [isGenerating, setIsGenerating] = useState(false);
  const [notification, setNotification] = useState<{text: string, sub?: string, type: 'success'|'info'|'undo'} | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // UI Mode States
  const [activeSidebar, setActiveSidebar] = useState<'none' | 'history' | 'adjust' | 'contrast' | 'saved'>('none');
  const [activeModal, setActiveModal] = useState<'none' | 'extract' | 'variations' | 'visualize' | 'export' | 'blindness'>('none');
  const [activeMenu, setActiveMenu] = useState<'none' | 'ai'>('none');
  const [isQuickView, setIsQuickView] = useState(false); // Presentation Mode
  const [blindnessMode, setBlindnessMode] = useState<string>('none');
  
  // Ads State
  const [showAds, setShowAds] = useState(true);

  // Refs
  const menuRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // --- Initialization ---
  useEffect(() => {
    if (initialPalette && initialPalette.colors.length > 0) {
      const newColors = initialPalette.colors.map((c, i) => ({
        id: `init-${i}-${Date.now()}`,
        hex: c,
        name: getColorName(c),
        locked: false,
        liked: false
      }));
      // Pad to 5 if needed
      while(newColors.length < 5) {
          newColors.push({ id: `pad-${newColors.length}`, hex: '#FFFFFF', name: 'White', locked: false, liked: false });
      }
      setColors(newColors.slice(0, 5));
      setHistory([newColors.slice(0, 5)]);
      setHistoryIndex(0);
    }
  }, [initialPalette]);

  // Click Outside Listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu('none');
      }
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node) && activeSidebar !== 'none') {
          // Optional: Auto-collapse behavior
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeSidebar]);

  // --- Core Logic ---
  const showNotificationToast = (text: string, type: 'success'|'info'|'undo' = 'info', sub?: string) => {
      setNotification({ text, type, sub });
      setTimeout(() => setNotification(null), 2500);
  };

  const generateColor = () => {
    const h = Math.floor(Math.random() * 360);
    const s = 60 + Math.random() * 40; 
    const l = 40 + Math.random() * 40; 
    const rgb = hslToRgb(h, s, l);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  };

  const handleGenerate = useCallback(() => {
    if (isGenerating || activeModal !== 'none') return;
    
    // Cinematic Motion Blur Trigger
    setIsGenerating(true);

    // Simulated Calculation Delay for effect
    setTimeout(() => {
        const newColors = colors.map(c => {
            if (c.locked) return c;
            const newHex = generateColor();
            return { ...c, hex: newHex, name: getColorName(newHex) };
        });
        
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push(newColors);
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
        setColors(newColors);
        setIsGenerating(false);
    }, 400); // Match CSS transition duration approx
  }, [colors, history, historyIndex, isGenerating, activeModal]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT' && activeModal === 'none' && !isQuickView) {
        e.preventDefault();
        handleGenerate();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
      if (e.key === 'Escape') {
          setActiveModal('none');
          setActiveSidebar('none');
          setActiveMenu('none');
          setIsQuickView(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleGenerate, activeModal, isQuickView]);

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(prev => prev - 1);
      setColors(history[historyIndex - 1]);
      showNotificationToast('Undo', 'undo');
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(prev => prev + 1);
      setColors(history[historyIndex + 1]);
      showNotificationToast('Redo', 'undo');
    }
  };

  const addToHistory = (newColors: ColorCol[]) => {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newColors);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      setColors(newColors);
  };

  const toggleLock = (index: number) => {
    const newColors = [...colors];
    newColors[index] = { ...newColors[index], locked: !newColors[index].locked };
    setColors(newColors);
    addToHistory(newColors); 
  };

  const removeColor = (index: number) => {
    if (colors.length > 2) {
      const newColors = colors.filter((_, i) => i !== index);
      addToHistory(newColors);
      showNotificationToast('Color removed');
    }
  };

  const addColor = (index: number) => {
    if (colors.length < 10) {
      const newHex = generateColor();
      const newColor = { id: `new-${Date.now()}`, hex: newHex, name: getColorName(newHex), locked: false, liked: false };
      const newColors = [...colors];
      newColors.splice(index + 1, 0, newColor);
      addToHistory(newColors);
    }
  };

  const handleSave = () => {
      if (onSavePalette) {
          onSavePalette({
              name: 'Project ' + new Date().toLocaleDateString(),
              colors: colors.map(c => c.hex),
              createdAt: Date.now()
          });
          setSaveSuccess(true);
          showNotificationToast('Saved!', 'success');
          setTimeout(() => setSaveSuccess(false), 2000);
      }
  };

  const handleCopy = (text: string) => {
      navigator.clipboard.writeText(text);
      showNotificationToast('COPIED!', 'success', text);
  };

  const startChatAnalysis = () => {
      showNotificationToast('Connecting...', 'info', 'Initializing AI Assistant');
      setTimeout(() => {
          onNavigate?.(AppView.COLOR_BOT, { 
              colors: colors.map(c => c.hex),
              name: 'Current Workspace'
          });
      }, 800);
  };

  // --- SVG Filters ---
  const FilterDefs = () => (
      <svg style={{ display: 'none' }}>
        <defs>
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0 0.558, 0.442, 0, 0, 0 0, 0.242, 0.758, 0, 0 0, 0, 0, 1, 0" />
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0 0.7, 0.3, 0, 0, 0 0, 0.3, 0.7, 0, 0 0, 0, 0, 1, 0" />
          </filter>
        </defs>
      </svg>
  );

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col bg-white dark:bg-[#050505] text-black dark:text-white font-sans transition-colors duration-300 overflow-hidden`}>
      <FilterDefs />
      
      {/* Texture Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>

      {/* Global Notification Toast */}
      <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[200] transition-all duration-300 ${notification ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}>
          <div className="bg-black/90 backdrop-blur-xl text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-4 border border-white/10 min-w-[280px] justify-center">
              {notification?.type === 'success' ? <Check size={18} className="text-green-400"/> : notification?.type === 'undo' ? <Undo size={18} className="text-blue-400"/> : <Info size={18} className="text-blue-400"/>}
              <div className="flex flex-col text-center">
                  <span className="text-sm font-bold tracking-wide">{notification?.text}</span>
                  {notification?.sub && <span className="text-[10px] text-white/50">{notification.sub}</span>}
              </div>
          </div>
      </div>

      {/* ----------------- I. Header Controls ----------------- */}
      <header className={`h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800 bg-white/90 dark:bg-[#050505]/90 backdrop-blur-md z-50 shrink-0 transition-transform duration-500 ${isQuickView ? '-translate-y-full' : 'translate-y-0'}`}>
        
        {/* Left: Hint */}
        <div className="hidden md:flex text-sm font-medium text-gray-500 dark:text-gray-400">
            Press the spacebar to generate color palettes!
        </div>

        {/* Center: Tools Cluster */}
        <div className="flex items-center gap-1 md:gap-4 mx-auto md:mx-0">
            <div className="flex items-center gap-1 sm:gap-2 text-gray-600 dark:text-gray-300 border-r border-gray-200 dark:border-gray-800 pr-4 mr-2">
                <button 
                    onClick={() => setActiveSidebar(activeSidebar === 'history' ? 'none' : 'history')}
                    className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors ${activeSidebar === 'history' ? 'bg-gray-100 dark:bg-gray-800' : ''}`} 
                    title="History"
                >
                    <MoreHorizontal size={20} />
                </button>
                <button 
                    onClick={handleGenerate}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-blue-600 dark:text-blue-400" 
                    title="Generate"
                >
                    <Sparkles size={20} />
                </button>
                <button 
                    onClick={() => setActiveModal('extract')}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" 
                    title="From Image"
                >
                    <Camera size={20} />
                </button>
                <button 
                    onClick={() => setActiveModal('variations')}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" 
                    title="Variations"
                >
                    <Grid size={20} />
                </button>
                <button 
                    onClick={() => setActiveSidebar(activeSidebar === 'contrast' ? 'none' : 'contrast')}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" 
                    title="Contrast"
                >
                    <Contrast size={20} />
                </button>
                <button 
                    onClick={() => setBlindnessMode(prev => prev === 'none' ? 'protanopia' : prev === 'protanopia' ? 'deuteranopia' : 'none')}
                    className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors ${blindnessMode !== 'none' ? 'text-blue-600 dark:text-blue-400' : ''}`} 
                    title="Blindness"
                >
                    <Glasses size={20} />
                </button>
                <button 
                    onClick={() => setActiveSidebar(activeSidebar === 'adjust' ? 'none' : 'adjust')}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors" 
                    title="Adjust"
                >
                    <Sliders size={20} />
                </button>
                
                <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-1"></div>
                
                <button onClick={handleUndo} disabled={historyIndex === 0} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-30" title="Undo">
                    <Undo size={20} />
                </button>
                <button onClick={handleRedo} disabled={historyIndex === history.length - 1} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-30" title="Redo">
                    <Redo size={20} />
                </button>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
                <button 
                    onClick={() => setIsQuickView(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm"
                >
                    <Eye size={18} />
                    <span className="hidden sm:inline">View</span>
                </button>
                <button 
                    onClick={() => setActiveModal('export')}
                    className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors font-medium text-sm"
                >
                    <Share size={18} />
                    <span className="hidden sm:inline">Export</span>
                </button>
                <button 
                    onClick={handleSave}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all font-medium text-sm text-white shadow-lg active:scale-95 ${saveSuccess ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}`}
                >
                    {saveSuccess ? <Check size={18} /> : <Heart size={18} fill={saveSuccess ? "currentColor" : "none"} />}
                    <span className="hidden sm:inline">{saveSuccess ? 'Saved' : 'Save'}</span>
                </button>
                <button 
                    onClick={() => setActiveSidebar(activeSidebar === 'saved' ? 'none' : 'saved')}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                >
                    <Menu size={20} />
                </button>
            </div>
        </div>
      </header>

      {/* ----------------- II. Main Canvas ----------------- */}
      <div 
        className="flex-1 flex w-full relative h-[calc(100vh-64px)]"
        style={{ filter: blindnessMode !== 'none' ? `url(#${blindnessMode})` : 'none' }}
      >
          {colors.map((color, index) => {
            const rgb = hexToRgb(color.hex);
            const brightness = rgb ? (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000 : 128;
            const isLight = brightness > 128;
            const textColor = isLight ? 'text-black' : 'text-white';
            const iconClass = isLight 
                ? 'text-black/60 hover:text-black bg-black/5 hover:bg-black/10' 
                : 'text-white/60 hover:text-white bg-white/10 hover:bg-white/20';

            return (
                <div 
                    key={color.id} 
                    className={`
                        flex-1 h-full relative group flex flex-col justify-end items-center pb-12 sm:pb-20
                        transition-[flex,filter] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-[flex,background-color]
                        ${isGenerating ? 'blur-md scale-y-105 opacity-90' : 'blur-0 scale-100 opacity-100'}
                    `}
                    style={{ backgroundColor: color.hex }}
                >
                    {/* Central Control Stack */}
                    <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20`}>
                        <button onClick={() => removeColor(index)} className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${iconClass}`} title="Remove"><X size={18} /></button>
                        <button onClick={() => setActiveModal('variations')} className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${iconClass}`} title="Shades"><Layers size={18} /></button>
                        <button onClick={handleSave} className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${iconClass}`} title="Save"><Heart size={18} /></button>
                        <div className={`p-2.5 rounded-full backdrop-blur-md shadow-lg cursor-grab active:cursor-grabbing ${iconClass}`} title="Drag"><GripVertical size={18} /></div>
                        <button onClick={() => handleCopy(color.hex)} className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${iconClass}`} title="Copy"><Copy size={18} /></button>
                        <button onClick={() => toggleLock(index)} className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${color.locked ? 'bg-white text-black ring-4 ring-black/10' : iconClass}`} title="Lock">
                            {color.locked ? <Lock size={18} className="text-blue-600" /> : <Unlock size={18} />}
                        </button>
                    </div>

                    {/* Add Button */}
                    <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 z-30 hidden md:block">
                        <button onClick={() => addColor(index)} className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:scale-110 transition-transform w-12 h-12 rounded-full shadow-lg flex items-center justify-center border border-gray-100 dark:border-gray-700">
                            <Plus size={24} />
                        </button>
                    </div>

                    {/* Locked Status Indicator */}
                    {color.locked && !isGenerating && (
                        <div className="absolute top-12 left-1/2 -translate-x-1/2 animate-in fade-in slide-in-from-top-4 duration-300 group-hover:opacity-0 transition-opacity">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isLight ? 'bg-black/10' : 'bg-white/10'} backdrop-blur-sm`}>
                                <Lock size={14} className={textColor} />
                            </div>
                        </div>
                    )}

                    {/* Info Footer */}
                    {!isQuickView && (
                        <div className={`text-center transition-transform duration-300 group-hover:-translate-y-2 ${textColor}`}>
                            <button 
                                className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-wide cursor-pointer hover:scale-105 transition-transform block mb-2"
                                onClick={() => handleCopy(color.hex)}
                            >
                                {color.hex.replace('#','')}
                            </button>
                            <span className="text-xs sm:text-sm font-medium opacity-80">{color.name}</span>
                        </div>
                    )}
                </div>
            );
          })}
      </div>

      {/* Presentation Mode Exit */}
      {isQuickView && (
          <button onClick={() => setIsQuickView(false)} className="fixed top-8 right-8 z-[200] p-4 bg-black/40 hover:bg-black/60 backdrop-blur-xl rounded-full text-white transition-all animate-in fade-in zoom-in border border-white/10 shadow-2xl">
              <X size={24} />
          </button>
      )}

      {/* Ads - Integrated per spec */}
      {showAds && !isQuickView && (
          <>
            {/* Top Right Ad */}
            <div className="absolute top-20 right-4 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 p-2 hidden lg:flex gap-3 animate-in slide-in-from-right-10 z-30">
                <div className="w-24 h-24 bg-black rounded shrink-0 overflow-hidden relative group">
                    <img alt="Shopify commerce abstract" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQWyAJelnQcKv7P2fJwMG63ORYPp8ku4xRXtKvqAKqLQQJN1XLKKBaOEkcoKDvKnTyx5QJpJduYVS_At2vZYc206ZT2OW__K-zeHuG5KqqWabo36qs_jL5A3km6SUz-YpnRms35hZ4iMW6EqGCiSrmo_HIlHgtF-aECNi5HaAMYR8Fxo8Xb2XHJB-QH_Z4bYhZLWvBEl47d3xLpKtwGYKQCCU8BQoS2frdeT1rHcg4KtW-cb7_cC6SW2nib5TvyN49NDh1q9rRhPG0"/>
                    <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold bg-black/30">Shopify</div>
                    <div className="absolute bottom-1 right-1 text-[10px] text-white/80">Ad</div>
                </div>
                <div className="flex flex-col justify-center gap-1">
                    <h4 className="font-bold text-sm text-gray-900 dark:text-gray-100">Shopify</h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-snug">Turn your ideas into business. Start for free then pay $1/month for 3 months.</p>
                    <span className="text-[10px] text-gray-400 mt-1">ads via Carbon</span>
                </div>
                <button onClick={() => setShowAds(false)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <X size={14} />
                </button>
            </div>
            
            {/* Bottom Center Ad */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 hidden lg:block">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-100 dark:border-gray-700 px-3 py-2 flex items-center gap-3 max-w-xl pr-8 relative">
                    <img alt="Book cover" class="w-10 h-10 rounded object-cover shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcovR9oBGkuAThnvvNP-2ag_Sza8Nab1ycsRowNcRYUyhes3JSjQfADST59szcql5CzNWQkj6HdRTD_u4gtTB2c1odgjlgMrWbHLX2wcMADxykPaHewCsoU3BPER0CrZGyOMuc1yzzpg1pamM-DwLKCMK8lSfGZf4DYM6RnJpVHB3BHXSDQ_VwHaqBtAU-Cc6miyTWcwoUsBXR8228falx0tkFx6CidWO3E2TDZWmNitVqPlC0htWgSz2ArDqhYlIZcYip7hbr2cJF"/>
                    <div className="text-xs text-gray-700 dark:text-gray-300">
                        <span className="font-bold text-gray-900 dark:text-white">Milk Books</span> Capture every precious moment. Create your custom photo book today. <a className="text-blue-600 dark:text-blue-400 font-medium hover:underline" href="#">Shop Photo Books</a>
                    </div>
                    <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                    <span className="text-[10px] text-gray-400 font-medium">ADS</span>
                    <button onClick={() => setShowAds(false)} className="absolute top-1/2 -translate-y-1/2 right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                        <X size={14} />
                    </button>
                </div>
            </div>
          </>
      )}

      {/* ----------------- Sidebars ----------------- */}

      {/* 1. History Sidebar */}
      <div 
        ref={sidebarRef}
        className={`fixed left-0 top-16 bottom-0 w-80 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-2xl shadow-2xl z-[90] transform transition-transform duration-300 border-r border-gray-100 dark:border-white/5 ${activeSidebar === 'history' ? 'translate-x-0' : '-translate-x-full'}`}
      >
          <div className="p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2"><History size={18} /> Timeline</h3>
                  <button onClick={() => setActiveSidebar('none')} className="text-gray-400 hover:text-black dark:hover:text-white"><X size={18}/></button>
              </div>
              
              <div className="relative mb-4">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Search history..." className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-blue-500" />
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                  {[...history].reverse().map((h, i) => (
                      <div key={i} onClick={() => { setColors(h); setHistoryIndex(history.length - 1 - i); }} className="p-3 rounded-xl border border-gray-100 dark:border-white/5 hover:border-blue-300 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 cursor-pointer transition-all group">
                          <div className="flex h-8 rounded-lg overflow-hidden mb-2 ring-1 ring-black/5 shadow-sm">
                              {h.map((c, idx) => <div key={idx} className="flex-1" style={{background: c.hex}}></div>)}
                          </div>
                          <div className="flex justify-between items-center px-1">
                              <span className="text-xs font-medium text-gray-500 dark:text-gray-400 group-hover:text-blue-600 transition-colors">{i === 0 ? 'Current Version' : `Version ${history.length - i}`}</span>
                              <span className="text-[10px] text-gray-400 bg-white dark:bg-white/10 border dark:border-white/10 px-1.5 rounded">{h.length} Colors</span>
                          </div>
                      </div>
                  ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/10">
                  <button className="w-full py-3 bg-black dark:bg-white text-white dark:text-black rounded-xl flex items-center justify-center gap-2 font-bold text-sm hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-lg group">
                      <Play size={16} fill="currentColor" className="group-hover:scale-110 transition-transform" /> Watch Tutorial
                  </button>
              </div>
          </div>
      </div>

      {/* 2. Contrast Sidebar */}
      <div className={`fixed right-0 top-16 bottom-0 w-96 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-2xl shadow-2xl z-[90] transform transition-transform duration-300 border-l border-gray-100 dark:border-white/5 ${activeSidebar === 'contrast' ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 h-full overflow-y-auto custom-scrollbar">
              <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2"><Contrast size={18} /> Accessibility</h3>
                  <button onClick={() => setActiveSidebar('none')} className="text-gray-400 hover:text-black dark:hover:text-white"><X size={18}/></button>
              </div>

              <div className="space-y-6">
                  {colors.map((c, i) => {
                      const nextColor = colors[(i + 1) % colors.length];
                      const ratio = getContrastRatio(c.hex, nextColor.hex);
                      const pass = ratio >= 4.5;

                      return (
                          <div key={i} className="p-5 rounded-2xl border border-gray-100 dark:border-white/10 bg-gray-50/50 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 transition-colors shadow-sm">
                              <div className="flex items-center justify-between mb-4">
                                  <div className="flex items-center gap-3">
                                      <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-600 shadow-md ring-1 ring-gray-100" style={{background: c.hex}}></div>
                                      <span className="text-xs text-gray-400 font-bold bg-white dark:bg-black px-1.5 py-0.5 rounded border dark:border-gray-700">VS</span>
                                      <div className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-600 shadow-md ring-1 ring-gray-100" style={{background: nextColor.hex}}></div>
                                  </div>
                                  <div className="text-right">
                                      <div className={`text-3xl font-mono font-bold leading-none ${pass ? 'text-green-500' : 'text-red-500'}`}>{ratio}:1</div>
                                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mt-1">{pass ? 'AA PASS' : 'AA FAIL'}</div>
                                  </div>
                              </div>
                              {!pass && (
                                  <button className="w-full py-2.5 bg-white dark:bg-transparent border border-blue-100 dark:border-blue-900 rounded-xl text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-200 transition-colors flex items-center justify-center gap-2 shadow-sm">
                                      <Wand2 size={12} /> Auto Fix (Non-Destructive)
                                  </button>
                              )}
                          </div>
                      );
                  })}
              </div>
          </div>
      </div>

      {/* 3. Adjust Sidebar */}
      <div className={`fixed right-0 top-16 bottom-0 w-80 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-2xl shadow-2xl z-[90] transform transition-transform duration-300 border-l border-gray-100 dark:border-white/5 ${activeSidebar === 'adjust' ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2"><Sliders size={18} /> Fine-Tuning</h3>
                  <button onClick={() => setActiveSidebar('none')} className="text-gray-400 hover:text-black dark:hover:text-white"><X size={18}/></button>
              </div>

              <div className="space-y-8">
                  {['Hue', 'Saturation', 'Brightness', 'Temperature'].map(adj => (
                      <div key={adj}>
                          <div className="flex justify-between text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-3 tracking-wider">
                              <span>{adj}</span>
                              <span className="font-mono text-black dark:text-white bg-gray-100 dark:bg-white/10 px-1.5 rounded">0</span>
                          </div>
                          <input type="range" min="-100" max="100" className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600 hover:accent-blue-500" />
                      </div>
                  ))}
                  
                  <div className="pt-6 border-t border-gray-100 dark:border-white/10">
                      <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-bold text-gray-900 dark:text-white">Analysis</span>
                      </div>
                      <div className="space-y-3 font-mono text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/5">
                          <div className="flex justify-between border-b border-gray-200 dark:border-white/10 pb-2"><span>RGB Space</span> <span>sRGB</span></div>
                          <div className="flex justify-between border-b border-gray-200 dark:border-white/10 pb-2"><span>Lab Delta</span> <span>~2.3</span></div>
                          <div className="flex justify-between"><span>CMYK Safe</span> <span className="text-green-600">Yes</span></div>
                      </div>
                  </div>

                  <div className="pt-2">
                      <label className="flex items-center gap-3 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer p-3 hover:bg-gray-50 dark:hover:bg-white/5 rounded-xl transition-colors border border-transparent hover:border-gray-200 dark:hover:border-white/10">
                          <div className="relative">
                              <input type="checkbox" className="sr-only peer" />
                              <div className="w-9 h-5 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                          </div>
                          <span>Lock Harmony Ratio</span>
                      </label>
                  </div>
              </div>
          </div>
      </div>

      {/* 4. Saved Palettes Sidebar */}
      <div className={`fixed right-0 top-16 bottom-0 w-80 bg-white/95 dark:bg-[#0A0A0A]/95 backdrop-blur-2xl shadow-2xl z-[90] transform transition-transform duration-300 border-l border-gray-100 dark:border-white/5 ${activeSidebar === 'saved' ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2"><Heart size={18} className="text-red-500 fill-red-500"/> Saved Palettes</h3>
                  <button onClick={() => setActiveSidebar('none')} className="text-gray-400 hover:text-black dark:hover:text-white"><X size={18}/></button>
              </div>
              
              <div className="relative mb-6">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" placeholder="Search collection..." className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition-colors" />
              </div>

              <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2">
                  {[1,2,3,4,5].map(i => (
                      <div key={i} className="p-3 border border-gray-100 dark:border-white/5 rounded-2xl hover:shadow-lg cursor-pointer transition-all group hover:-translate-y-1 bg-white dark:bg-white/5">
                          <div className="flex h-10 rounded-xl overflow-hidden mb-3">
                              {colors.map(c => <div key={c.id} className="flex-1" style={{background: c.hex}}></div>)}
                          </div>
                          <div className="flex justify-between items-center px-1">
                              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Project Alpha {i}</span>
                              <button className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14} /></button>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </div>

      {/* ----------------- Modals ----------------- */}

      {/* 1. Extract Modal */}
      {activeModal === 'extract' && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md p-6 animate-in fade-in duration-300" onClick={() => setActiveModal('none')}>
              <div className="bg-white dark:bg-[#121212] rounded-[32px] shadow-2xl w-full max-w-3xl overflow-hidden transform transition-all scale-100 border border-gray-200 dark:border-white/10" onClick={e => e.stopPropagation()}>
                  <div className="p-8 border-b border-gray-100 dark:border-white/10 flex justify-between items-center">
                      <div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3"><Camera size={24} className="text-blue-500"/> Color Extraction</h3>
                          <p className="text-gray-500 dark:text-gray-400 mt-1">Upload an image to identify dominant clusters.</p>
                      </div>
                      <button onClick={() => setActiveModal('none')} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"><X size={24} className="text-gray-400"/></button>
                  </div>
                  <div className="p-12 bg-gray-50/50 dark:bg-black/20">
                      <div className="grid grid-cols-3 gap-6 mb-8">
                          {['Upload File', 'From URL', 'Camera'].map((label, i) => (
                              <button key={i} className="flex flex-col items-center gap-4 p-8 bg-white dark:bg-white/5 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-2xl hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-all group shadow-sm hover:shadow-md">
                                  <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                      {i===0 ? <ImageIcon size={28}/> : i===1 ? <Link size={28}/> : <Aperture size={28}/>}
                                  </div>
                                  <span className="font-bold text-sm text-gray-600 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400">{label}</span>
                              </button>
                          ))}
                      </div>
                      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700/50 rounded-xl p-4 flex items-start gap-4">
                          <AlertCircle size={20} className="text-yellow-600 dark:text-yellow-400 shrink-0 mt-0.5" />
                          <div>
                              <h4 className="font-bold text-sm text-yellow-800 dark:text-yellow-200">AI Clustering Active</h4>
                              <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1 leading-relaxed">Our K-means algorithm will automatically group similar pixels to find the most representative palette.</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* 2. Variations View */}
      {activeModal === 'variations' && (
          <div className="fixed inset-0 z-[200] bg-white/98 dark:bg-[#050505]/98 backdrop-blur-xl animate-in slide-in-from-bottom-10" onClick={e => e.stopPropagation()}>
              <div className="max-w-[1600px] mx-auto p-10 h-full flex flex-col">
                  <div className="flex justify-between items-center mb-12">
                      <div>
                          <h2 className="text-4xl font-bold flex items-center gap-4 mb-2 text-gray-900 dark:text-white"><Grid size={32} className="text-blue-500"/> Palette Explorations</h2>
                          <p className="text-gray-500 dark:text-gray-400 text-lg">Algorithmic variations based on color theory.</p>
                      </div>
                      <button onClick={() => setActiveModal('none')} className="p-4 bg-gray-100 dark:bg-white/10 rounded-full hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"><X size={24} className="text-black dark:text-white"/></button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-20 px-2 custom-scrollbar">
                      {['Analogous', 'Monochromatic', 'Triadic', 'Complementary', 'Split Complementary', 'Tetradic', 'Pastel Shades', 'Neon Pop', 'Vintage'].map((theory, idx) => (
                          <div key={theory} className="group bg-white dark:bg-white/5 p-6 rounded-3xl border border-gray-200 dark:border-white/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                              <div className="flex justify-between items-center mb-6">
                                  <h4 className="font-bold text-xl text-gray-900 dark:text-white">{theory}</h4>
                                  <div className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-bold">98% Harmony</div>
                              </div>
                              <div className="flex h-32 rounded-2xl overflow-hidden shadow-sm mb-6 ring-1 ring-black/5 dark:ring-white/10">
                                  {colors.map((c, i) => (
                                      <div key={i} className="flex-1" style={{background: generateTintsAndShades(c.hex)[(i+idx) % 10]}}></div>
                                  ))}
                              </div>
                              <div className="flex justify-end">
                                  <button className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-sm font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-300">Integrate Palette</button>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      )}

      {/* 3. Export Modal */}
      {activeModal === 'export' && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md p-6 animate-in fade-in zoom-in-95 duration-200" onClick={() => setActiveModal('none')}>
              <div className="bg-white dark:bg-[#121212] rounded-[32px] shadow-2xl w-full max-w-5xl p-10 overflow-hidden border border-gray-200 dark:border-white/10" onClick={e => e.stopPropagation()}>
                  <div className="flex justify-between items-start mb-10">
                      <div>
                          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Export Hub</h2>
                          <p className="text-gray-500 dark:text-gray-400 text-lg">Get your palette in any professional format.</p>
                      </div>
                      <button onClick={() => setActiveModal('none')}><X size={28} className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"/></button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                      {[
                          { l: 'CSS HEX', i: FileCode }, { l: 'CSS RGB', i: Hash }, { l: 'SASS Vars', i: FileCode }, { l: 'Tailwind Config', i: PaletteIcon },
                          { l: 'JSON Data', i: FileJson }, { l: 'Image (PNG)', i: ImageIcon }, { l: 'Figma Token', i: Shapes }, { l: 'Share URL', i: Link }
                      ].map((item, idx) => (
                          <button key={idx} className="p-6 rounded-2xl border border-gray-200 dark:border-white/10 hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 transition-all flex flex-col items-center gap-4 text-center group hover:shadow-lg bg-white dark:bg-white/5">
                              <item.i size={32} className="text-gray-400 group-hover:text-blue-500 transition-colors"/>
                              <span className="font-bold text-sm text-gray-700 dark:text-gray-200 group-hover:text-blue-700 dark:group-hover:text-blue-400">{item.l}</span>
                          </button>
                      ))}
                  </div>
                  
                  <div className="bg-gray-900 rounded-2xl p-8 text-white font-mono text-sm overflow-x-auto relative group shadow-inner border border-white/10">
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-sans font-bold flex items-center gap-2 transition-colors"><Copy size={14}/> Copy Code</button>
                      </div>
                      <pre className="opacity-80">{`:root {\n${colors.map((c,i) => `  --color-primary-${i+1}: ${c.hex};`).join('\n')}\n}`}</pre>
                  </div>
              </div>
          </div>
      )}

      {/* 4. Visualize Overlay */}
      {activeModal === 'visualize' && (
          <div className="fixed inset-0 z-[200] bg-[#f8f9fa] dark:bg-[#0A0A0A] animate-in fade-in duration-300" onClick={e => e.stopPropagation()}>
              <div className="absolute top-0 left-0 right-0 h-20 px-8 flex justify-between items-center z-20 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/10">
                  <div>
                      <h3 className="text-xl font-bold flex items-center gap-3 text-gray-900 dark:text-white"><Shapes size={24} className="text-purple-500" /> Visualization Mode</h3>
                  </div>
                  <div className="flex gap-4">
                      <div className="flex items-center bg-gray-100 dark:bg-white/10 rounded-lg p-1">
                          <button className="px-4 py-1.5 bg-white dark:bg-white/10 rounded-md shadow-sm text-xs font-bold text-black dark:text-white">Light UI</button>
                          <button className="px-4 py-1.5 text-gray-500 dark:text-gray-400 text-xs font-bold hover:text-black dark:hover:text-white">Dark UI</button>
                      </div>
                      <button onClick={() => setActiveModal('none')} className="px-6 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 font-bold text-sm transition-colors">Exit</button>
                  </div>
              </div>
              
              <div className="h-full w-full pt-20 overflow-y-auto custom-scrollbar">
                  <div className="max-w-7xl mx-auto p-12">
                      <div className="grid grid-cols-2 gap-12">
                          {/* Logo Mockup */}
                          <div className="aspect-video bg-white dark:bg-[#151515] rounded-3xl shadow-xl flex items-center justify-center relative overflow-hidden group hover:shadow-2xl transition-shadow border border-gray-100 dark:border-white/5">
                              <div className="absolute top-6 right-6 bg-gray-100 dark:bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Branding</div>
                              <div className="text-7xl font-black tracking-tighter" style={{ color: colors[2].hex }}>
                                  BRAND<span style={{ color: colors[3].hex }}>.</span>
                              </div>
                          </div>
                          
                          {/* Dashboard Mockup */}
                          <div className="aspect-video bg-white dark:bg-[#151515] rounded-3xl shadow-xl p-8 flex flex-col relative overflow-hidden hover:shadow-2xl transition-shadow border border-gray-100 dark:border-white/5">
                              <div className="absolute top-6 right-6 bg-gray-100 dark:bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Dashboard</div>
                              <div className="w-1/3 h-8 bg-gray-100 dark:bg-white/10 rounded-lg mb-8"></div>
                              <div className="flex gap-4 mb-8">
                                  <div className="w-24 h-24 rounded-2xl" style={{background: colors[0].hex}}></div>
                                  <div className="w-24 h-24 rounded-2xl" style={{background: colors[1].hex}}></div>
                                  <div className="w-24 h-24 rounded-2xl" style={{background: colors[4].hex}}></div>
                              </div>
                              <div className="mt-auto flex items-end gap-4 h-32">
                                  {colors.map((c, i) => (
                                      <div key={i} className="flex-1 rounded-t-xl transition-all duration-1000 ease-out" style={{ background: c.hex, height: `${30 + Math.random() * 60}%` }}></div>
                                  ))}
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};
