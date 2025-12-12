
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  MoreHorizontal, Camera, Sparkles, Grid, Shapes, Contrast, Glasses, Sliders, 
  Undo, Redo, Eye, Share, Save, Menu, X, Layers, Heart, Move, Copy, Info, 
  Lock, Unlock, Plus, Check, Play, History, Video, Image as ImageIcon, Link, 
  Aperture, FileCode, FileJson, Hash, Download, MessageSquare,
  Wand2, Monitor, Search, Trash2, Smartphone, Palette as PaletteIcon, Command,
  RefreshCcw, Maximize, AlertCircle
} from 'lucide-react';
import { Palette as PaletteType, Language, AppView } from '../types';
import { rgbToHex, hslToRgb, getColorName, generateTintsAndShades, getContrastRatio, getWCAGRating, hexToRgb, rgbToCmyk, rgbToLab } from '../utils/colorUtils';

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
  const [isGenerating, setIsGenerating] = useState(false);
  const [notification, setNotification] = useState<{text: string, type: 'success'|'info'|'undo'} | null>(null);

  // --- UI Mode States ---
  const [activeSidebar, setActiveSidebar] = useState<'none' | 'history' | 'adjust' | 'contrast' | 'saved'>('none');
  const [activeModal, setActiveModal] = useState<'none' | 'extract' | 'variations' | 'visualize' | 'export' | 'blindness'>('none');
  const [activeMenu, setActiveMenu] = useState<'none' | 'ai'>('none');
  const [isQuickView, setIsQuickView] = useState(false);
  const [blindnessMode, setBlindnessMode] = useState<string>('none');
  
  // Ad States
  const [showTopAd, setShowTopAd] = useState(true);
  const [showBottomAd, setShowBottomAd] = useState(true);
  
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
      while(newColors.length < 5) {
          newColors.push({ id: `pad-${newColors.length}`, hex: '#FFFFFF', name: 'White', locked: false, liked: false });
      }
      setColors(newColors.slice(0, 5));
      setHistory([newColors.slice(0, 5)]);
      setHistoryIndex(0);
    }
  }, [initialPalette]);

  // Click Outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu('none');
      }
      // Auto-collapse sidebar if clicking main canvas
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node) && activeSidebar !== 'none') {
          // Optional: Uncomment to enable auto-collapse on click outside
          // setActiveSidebar('none'); 
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeSidebar]);

  // --- Core Logic ---
  const showNotification = (text: string, type: 'success'|'info'|'undo' = 'info') => {
      setNotification({ text, type });
      setTimeout(() => setNotification(null), 2000);
  };

  const generateColor = () => {
    const h = Math.floor(Math.random() * 360);
    const s = 60 + Math.random() * 40; 
    const l = 40 + Math.random() * 40; 
    const rgb = hslToRgb(h, s, l);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  };

  const handleGenerate = useCallback(() => {
    // Pulse Animation
    setIsGenerating(true);
    
    // Slight delay for "haptic" visual feel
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
    }, 150); // 150ms delay for "loading" feel
  }, [colors, history, historyIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT' && activeModal === 'none' && !isQuickView) {
        e.preventDefault();
        handleGenerate();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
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
      showNotification('Action Undone', 'undo');
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(prev => prev + 1);
      setColors(history[historyIndex + 1]);
      showNotification('Action Redone', 'undo');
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
  };

  const removeColor = (index: number) => {
    if (colors.length > 2) {
      const newColors = colors.filter((_, i) => i !== index);
      addToHistory(newColors);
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
          // Show visual feedback originating from button
          showNotification('Palette Saved Successfully!', 'success');
      }
  };

  const handleCopy = (text: string) => {
      navigator.clipboard.writeText(text);
      showNotification(`Copied ${text}`, 'info');
  };

  // --- Render Helpers ---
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
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#ffffff] text-black font-sans overflow-hidden">
      <FilterDefs />
      
      {/* 0. Texture Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 opacity-[0.04] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>

      {/* I. Command Center Header */}
      <header className={`h-[64px] flex items-center justify-between px-6 shrink-0 z-[60] transition-transform duration-500 ease-in-out ${isQuickView ? '-translate-y-full' : 'translate-y-0'} bg-white/70 backdrop-blur-xl border-b border-white/20 shadow-sm`}>
        
        {/* Left: Branding & Generator */}
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
                <button onClick={() => onNavigate?.(AppView.HOME)} className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors"><Command size={20}/></button>
           </div>
           <div className="h-6 w-px bg-black/10"></div>
           <button onClick={handleGenerate} className="group flex items-center gap-2 text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors">
               <span className="bg-black/5 group-hover:bg-blue-100 p-1.5 rounded-md transition-colors"><RefreshCcw size={14} className={isGenerating ? 'animate-spin' : ''}/></span>
               Generate
           </button>
           <span className="text-[10px] font-mono text-gray-400 border border-gray-200 px-1.5 rounded bg-gray-50 hidden md:inline-block">SPACE</span>
        </div>

        {/* Center: Dynamic Tools */}
        <div className="flex items-center bg-black/5 p-1 rounded-xl border border-black/5 shadow-inner">
            <button onClick={() => setActiveModal('extract')} className="p-2 hover:bg-white rounded-lg text-gray-500 hover:text-black transition-all hover:shadow-sm" title="Extract"><Camera size={18} /></button>
            <button onClick={() => setActiveModal('variations')} className="p-2 hover:bg-white rounded-lg text-gray-500 hover:text-black transition-all hover:shadow-sm" title="Variations"><Grid size={18} /></button>
            <button onClick={() => setActiveModal('visualize')} className="p-2 hover:bg-white rounded-lg text-gray-500 hover:text-black transition-all hover:shadow-sm" title="Visualize"><Monitor size={18} /></button>
            <div className="w-px h-4 bg-black/10 mx-1"></div>
            <button onClick={() => setActiveSidebar(activeSidebar === 'contrast' ? 'none' : 'contrast')} className="p-2 hover:bg-white rounded-lg text-gray-500 hover:text-black transition-all hover:shadow-sm" title="Contrast"><Contrast size={18} /></button>
            <button onClick={() => setActiveSidebar(activeSidebar === 'adjust' ? 'none' : 'adjust')} className="p-2 hover:bg-white rounded-lg text-gray-500 hover:text-black transition-all hover:shadow-sm" title="Adjust"><Sliders size={18} /></button>
            <button onClick={() => setBlindnessMode(blindnessMode === 'none' ? 'protanopia' : 'none')} className={`p-2 hover:bg-white rounded-lg transition-all hover:shadow-sm ${blindnessMode !== 'none' ? 'text-blue-600 bg-white shadow-sm' : 'text-gray-500 hover:text-black'}`} title="Blindness"><Glasses size={18} /></button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
            <div className="flex items-center mr-2">
                <button onClick={handleUndo} disabled={historyIndex === 0} className="p-2 text-gray-400 hover:text-black disabled:opacity-30 transition-colors"><Undo size={18} /></button>
                <button onClick={handleRedo} disabled={historyIndex === history.length - 1} className="p-2 text-gray-400 hover:text-black disabled:opacity-30 transition-colors"><Redo size={18} /></button>
            </div>
            
            <button onClick={() => setActiveModal('export')} className="px-4 py-2 hover:bg-black/5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                <Share size={16} /> Export
            </button>
            
            <button 
                onClick={handleSave}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-sm shadow-lg shadow-blue-500/20 transition-all active:scale-95 flex items-center gap-2"
            >
                <Heart size={16} fill="currentColor" /> Save
            </button>
            
            <button onClick={() => setActiveSidebar(activeSidebar === 'saved' ? 'none' : 'saved')} className="p-2 hover:bg-black/5 rounded-lg text-gray-600 transition-colors"><Menu size={20} /></button>
        </div>
      </header>

      {/* Notification Toast (Dynamic Island Style) */}
      <div className={`fixed top-20 left-1/2 -translate-x-1/2 z-[200] transition-all duration-300 ${notification ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}>
          <div className="bg-black/80 backdrop-blur-md text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/10">
              {notification?.type === 'success' ? <Check size={16} className="text-green-400"/> : notification?.type === 'undo' ? <Undo size={16} className="text-blue-400"/> : <Info size={16} className="text-blue-400"/>}
              <span className="text-sm font-medium">{notification?.text}</span>
          </div>
      </div>

      {/* II. Main Canvas */}
      <div 
        className="flex-1 flex w-full relative h-[calc(100vh-64px)] overflow-hidden"
        style={{ filter: blindnessMode !== 'none' ? `url(#${blindnessMode})` : 'none' }}
      >
          {colors.map((color, index) => {
            const rgb = hexToRgb(color.hex);
            const brightness = rgb ? (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000 : 128;
            const textColor = brightness > 128 ? 'text-black' : 'text-white';
            const iconClass = brightness > 128 ? 'text-black/60 hover:text-black bg-black/5 hover:bg-black/10' : 'text-white/60 hover:text-white bg-white/10 hover:bg-white/20';

            return (
                <div 
                    key={color.id} 
                    className={`flex-1 h-full relative group flex flex-col justify-end transition-[background-color,flex] duration-500 ease-out will-change-auto ${isGenerating ? 'animate-pulse' : ''}`}
                    style={{ backgroundColor: color.hex }}
                >
                    {/* Floating Controls (Tactile Stack) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 z-20">
                        <button onClick={() => removeColor(index)} className={`p-3 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${iconClass}`} title="Remove"><X size={20} /></button>
                        <button onClick={() => setActiveModal('variations')} className={`p-3 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${iconClass}`} title="Variations"><Layers size={20} /></button>
                        <button onClick={() => handleCopy(color.hex)} className={`p-3 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${iconClass}`} title="Copy"><Copy size={20} /></button>
                        <button onClick={() => toggleLock(index)} className={`p-3 rounded-full backdrop-blur-md shadow-lg transition-transform hover:scale-110 ${color.locked ? 'bg-white text-black ring-2 ring-black/10' : iconClass}`} title="Lock">
                            {color.locked ? <Lock size={20} className={color.locked ? 'animate-pulse text-blue-600' : ''} /> : <Unlock size={20} />}
                        </button>
                        <div className={`p-3 rounded-full backdrop-blur-md shadow-lg cursor-grab active:cursor-grabbing ${iconClass}`}><Move size={20} /></div>
                    </div>

                    {/* Add Button (Visual Hint) */}
                    <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 z-30 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110">
                        <button 
                            onClick={() => addColor(index)}
                            className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center text-gray-700 hover:text-blue-600 transition-colors border-2 border-gray-100"
                        >
                            <Plus size={20} />
                        </button>
                    </div>

                    {/* Info (Monospace Precision) */}
                    {!isQuickView && (
                        <div className={`absolute bottom-16 left-8 flex flex-col items-start pb-4 opacity-90 transition-transform duration-300 group-hover:-translate-y-2 ${textColor}`}>
                            <button 
                                className="text-3xl font-mono font-bold uppercase tracking-tight mb-2 hover:scale-105 transition-transform"
                                onClick={() => handleCopy(color.hex)}
                            >
                                {color.hex}
                            </button>
                            <span className="text-xs font-bold opacity-60 uppercase tracking-widest">{color.name}</span>
                        </div>
                    )}
                </div>
            );
          })}
      </div>

      {/* Ads */}
      {showTopAd && !isQuickView && (
          <div className="fixed top-20 right-6 bg-white/80 backdrop-blur-xl p-3 rounded-2xl shadow-2xl z-30 w-56 border border-white/20 animate-in slide-in-from-right-10 hidden lg:block">
              <div className="flex justify-between items-start mb-2">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Partner</span>
                  <button onClick={() => setShowTopAd(false)} className="text-gray-300 hover:text-gray-500"><X size={12} /></button>
              </div>
              <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#95BF47] rounded-xl text-white flex items-center justify-center font-bold text-lg shadow-sm">S</div>
                  <div>
                      <div className="text-sm font-bold text-gray-900">Shopify</div>
                      <div className="text-[10px] text-gray-500 leading-tight">Start your business today.</div>
                  </div>
              </div>
          </div>
      )}

      {/* Sidebars */}
      
      {/* 1. Left Sidebar: Workspace History */}
      <div 
        ref={sidebarRef}
        className={`fixed left-0 top-[64px] bottom-0 w-72 bg-white/90 backdrop-blur-xl shadow-[20px_0_40px_rgba(0,0,0,0.05)] z-[90] transform transition-transform duration-300 border-r border-gray-100 ${activeSidebar === 'history' ? 'translate-x-0' : '-translate-x-full'}`}
      >
          <div className="p-6 h-full flex flex-col">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2"><History size={18}/> Timeline</h3>
              <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar">
                  {[...history].reverse().map((h, i) => (
                      <div key={i} onClick={() => { setColors(h); setHistoryIndex(history.length - 1 - i); }} className="group cursor-pointer">
                          <div className="flex h-4 rounded-full overflow-hidden ring-1 ring-black/5 mb-2 transition-transform group-hover:scale-105">
                              {h.map((c, idx) => <div key={idx} className="flex-1" style={{background: c.hex}}></div>)}
                          </div>
                          <span className="text-xs text-gray-400 group-hover:text-blue-600 transition-colors pl-1">
                              {i === 0 ? 'Current' : `${i} changes ago`}
                          </span>
                      </div>
                  ))}
              </div>
          </div>
      </div>

      {/* 2. Right Sidebar: Fine Tuning */}
      <div className={`fixed right-0 top-[64px] bottom-0 w-80 bg-white/90 backdrop-blur-xl shadow-[-20px_0_40px_rgba(0,0,0,0.05)] z-[90] transform transition-transform duration-300 border-l border-gray-100 ${activeSidebar === 'adjust' ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 h-full overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2"><Sliders size={18}/> Precision</h3>
                  <button onClick={() => setActiveSidebar('none')}><X size={18} className="text-gray-400"/></button>
              </div>
              
              <div className="space-y-8">
                  {['Hue', 'Saturation', 'Lightness'].map(adj => (
                      <div key={adj}>
                          <div className="flex justify-between text-xs font-bold text-gray-400 uppercase mb-3">
                              <span>{adj}</span>
                              <span className="font-mono text-gray-600">0</span>
                          </div>
                          <input type="range" className="w-full h-1 bg-gray-200 rounded-full appearance-none cursor-pointer accent-blue-600" />
                      </div>
                  ))}
                  
                  <div className="pt-6 border-t border-gray-100">
                      <h4 className="text-xs font-bold text-gray-900 uppercase mb-4">Color Space</h4>
                      <div className="space-y-2 font-mono text-xs text-gray-500">
                          <div className="flex justify-between"><span>RGB</span> <span>120, 40, 200</span></div>
                          <div className="flex justify-between"><span>CMYK</span> <span>10, 80, 0, 0</span></div>
                          <div className="flex justify-between"><span>LAB</span> <span>45, 60, -20</span></div>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* 3. Right Sidebar: Contrast */}
      <div className={`fixed right-0 top-[64px] bottom-0 w-96 bg-white/90 backdrop-blur-xl shadow-[-20px_0_40px_rgba(0,0,0,0.05)] z-[90] transform transition-transform duration-300 border-l border-gray-100 ${activeSidebar === 'contrast' ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-6 h-full overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2"><Contrast size={18}/> Accessibility</h3>
                  <button onClick={() => setActiveSidebar('none')}><X size={18} className="text-gray-400"/></button>
              </div>
              
              <div className="space-y-4">
                  {colors.map((c, i) => {
                      const next = colors[(i + 1) % colors.length];
                      const ratio = getContrastRatio(c.hex, next.hex);
                      return (
                          <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                              <div className="flex items-center gap-3 mb-3">
                                  <div className="w-8 h-8 rounded-full border border-gray-200" style={{background: c.hex}}></div>
                                  <span className="text-xs text-gray-400">vs</span>
                                  <div className="w-8 h-8 rounded-full border border-gray-200" style={{background: next.hex}}></div>
                              </div>
                              <div className="flex justify-between items-end">
                                  <span className={`text-2xl font-mono font-bold ${ratio >= 4.5 ? 'text-green-500' : 'text-red-500'}`}>{ratio}:1</span>
                                  <button className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors">Auto Fix</button>
                              </div>
                          </div>
                      );
                  })}
              </div>
          </div>
      </div>

      {/* Modals */}
      {activeModal === 'export' && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in zoom-in-95" onClick={() => setActiveModal('none')}>
              <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl p-8 overflow-hidden" onClick={e => e.stopPropagation()}>
                  <div className="flex justify-between items-start mb-8">
                      <div>
                          <h2 className="text-3xl font-bold text-gray-900 mb-2">Export Hub</h2>
                          <p className="text-gray-500">Professional formats for your workflow.</p>
                      </div>
                      <button onClick={() => setActiveModal('none')}><X size={24} className="text-gray-400 hover:text-gray-600"/></button>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                      {[
                          { l: 'CSS', i: FileCode }, { l: 'JSON', i: FileJson }, { l: 'SCSS', i: Hash }, { l: 'Tailwind', i: PaletteIcon },
                          { l: 'Figma', i: Shapes }, { l: 'Adobe ASE', i: PaletteIcon }, { l: 'Image', i: ImageIcon }, { l: 'PDF', i: FileCode }
                      ].map((item, idx) => (
                          <button key={idx} className="p-6 rounded-2xl border border-gray-100 hover:border-blue-500 hover:bg-blue-50 transition-all flex flex-col items-center gap-3 group text-center">
                              <item.i size={28} className="text-gray-400 group-hover:text-blue-500 transition-colors" />
                              <span className="font-bold text-sm text-gray-700">{item.l}</span>
                          </button>
                      ))}
                  </div>
                  
                  <div className="bg-gray-900 rounded-xl p-6 text-white font-mono text-xs overflow-x-auto">
                      <div className="flex justify-between mb-2 opacity-50 text-[10px] uppercase">
                          <span>Preview: CSS</span>
                          <button className="hover:text-white transition-colors">Copy</button>
                      </div>
                      <pre>{`:root {\n${colors.map((c,i) => `  --color-${i+1}: ${c.hex};`).join('\n')}\n}`}</pre>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};
