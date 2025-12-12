
import React, { useState, useEffect, useRef } from 'react';
import { 
  Copy, Check, Search, Palette, RefreshCcw, Eye, 
  Maximize, Info, MessageSquare, Plus, Download, Save, 
  ArrowRight, Zap, Link, X, ChevronRight, Grid, Layers,
  Droplet, EyeOff, BookOpen, Share2, Printer, Hexagon, Component,
  Heart, Sliders, Globe, AlertCircle, FileDigit, Layout, Scan,
  MoreHorizontal
} from 'lucide-react';
import { AppView, Palette as PaletteType } from '../types';
import { 
  hexToRgb, rgbToHsl, hexToHsv, rgbToCmyk, 
  rgbToLab
} from '../utils/colorUtils';

interface ListOfColorsProps {
  onNavigate?: (view: AppView) => void;
  onSave?: (palette: PaletteType) => void;
}

// 500 Colors Generator
const generateColorList = () => {
  const richColors = [];
  const names = [
      "Red", "Orange", "Yellow", "Lime", "Green", "Teal", "Cyan", "Sky", "Blue", "Indigo", "Violet", "Purple", "Pink", "Rose", "Slate", "Gray", "Zinc", "Neutral", "Stone", "Amber"
  ];
  
  for (let i = 0; i < 50; i++) {
      const hue = Math.floor((i / 50) * 360);
      for (let j = 0; j < 10; j++) {
          const l = 92 - (j * 8.5); 
          const s = 80 + (Math.sin(j) * 10); 
          
          // HSL -> HEX conversion inline for speed
          const c = (1 - Math.abs(2 * l / 100 - 1)) * (s / 100);
          const x = c * (1 - Math.abs((hue / 60) % 2 - 1));
          const m = l / 100 - c / 2;
          let r = 0, g = 0, b = 0;

          if (0 <= hue && hue < 60) { r = c; g = x; b = 0; }
          else if (60 <= hue && hue < 120) { r = x; g = c; b = 0; }
          else if (120 <= hue && hue < 180) { r = 0; g = c; b = x; }
          else if (180 <= hue && hue < 240) { r = 0; g = x; b = c; }
          else if (240 <= hue && hue < 300) { r = x; g = 0; b = c; }
          else if (300 <= hue && hue < 360) { r = c; g = 0; b = x; }

          const toHex = (n: number) => {
            const hex = Math.round((n + m) * 255).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
          };
          const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
          
          let suffix = '';
          if (l > 80) suffix = 'Mist';
          else if (l > 60) suffix = 'Light';
          else if (l > 40) suffix = 'Pure';
          else if (l > 20) suffix = 'Deep';
          else suffix = 'Dark';

          const baseName = names[Math.floor(hue / 18)] || "Color";

          richColors.push({
              name: `${suffix} ${baseName} ${j+1}`,
              hex: hex,
              id: `${i}-${j}`
          });
      }
  }
  return richColors.slice(0, 500); 
};

export const ListOfColors: React.FC<ListOfColorsProps> = ({ onNavigate, onSave }) => {
  const [colors, setColors] = useState<{name: string, hex: string, id: string}[]>([]);
  const [search, setSearch] = useState('');
  
  // Menu State
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  // Modal States
  const [fullscreenColor, setFullscreenColor] = useState<string | null>(null);
  const [quickViewColor, setQuickViewColor] = useState<{name: string, hex: string} | null>(null);
  const [infoViewColor, setInfoViewColor] = useState<{name: string, hex: string} | null>(null);
  
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    setColors(generateColorList());
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuOpen = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      
      const rect = e.currentTarget.getBoundingClientRect();
      
      // Calculate optimized position
      const menuWidth = 280;
      const menuHeight = 520;
      
      let x = rect.left; 
      let y = rect.bottom + 8; // Default to below

      // Check right edge
      if (x + menuWidth > window.innerWidth) {
          x = window.innerWidth - menuWidth - 20;
      }
      
      // Check bottom edge - if not enough space, flip to top
      if (y + menuHeight > window.innerHeight) {
          y = rect.top - menuHeight - 8;
      }

      setMenuPosition({ x, y });
      setActiveMenuId(id);
  };

  const copyToClipboard = (text: string, label: string) => {
      navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(null), 1500);
  };

  const saveColor = (color: {name: string, hex: string}) => {
      if (onSave) {
          onSave({
              name: color.name,
              colors: [color.hex],
              description: `Single color: ${color.name}`,
              createdAt: Date.now()
          });
      }
      setActiveMenuId(null);
  };

  const filteredColors = search 
    ? colors.filter(c => c.hex.toLowerCase().includes(search.toLowerCase()) || c.name.toLowerCase().includes(search.toLowerCase()))
    : colors;

  const renderMenu = () => {
      const c = colors.find(col => col.id === activeMenuId);
      if (!c) return null;

      // Prepare Copy Values
      const rgb = hexToRgb(c.hex);
      const rgbStr = rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : '';
      const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : { h:0, s:0, l:0 };
      const hslStr = `${hsl.h}, ${hsl.s}%, ${hsl.l}%`;
      const hsv = hexToHsv(c.hex);
      const hsvStr = `${hsv.h}, ${hsv.s}%, ${hsv.v}%`;
      const cmyk = rgb ? rgbToCmyk(rgb.r, rgb.g, rgb.b) : { c:0, m:0, y:0, k:0 };
      const cmykStr = `${cmyk.c}, ${cmyk.m}, ${cmyk.y}, ${cmyk.k}`;
      const lab = rgb ? rgbToLab(rgb.r, rgb.g, rgb.b) : { l:0, a:0, b:0 };
      const labStr = `${lab.l}, ${lab.a}, ${lab.b}`;
      const url = window.location.origin + '/color/' + c.hex.replace('#','');

      const MenuItem = ({ icon: Icon, label, onClick, iconColor = "text-white/60", className = "" }: any) => (
        <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-all group hover:bg-white/5 text-white/80 hover:text-white ${className}`}>
            <Icon size={16} className={`${iconColor} transition-transform group-hover:scale-110`} /> 
            <span className="font-medium">{label}</span>
        </button>
      );

      const CopyItem = ({ label, value, full = false }: any) => (
          <button 
            onClick={() => copyToClipboard(value, label)}
            className={`${full ? 'col-span-2' : ''} bg-[#1e1e1e] hover:bg-[#2a2a2a] border border-white/5 hover:border-white/10 rounded-lg py-2.5 flex items-center justify-center transition-all group active:scale-95`}
          >
              <span className="text-[10px] font-bold text-white/40 group-hover:text-white/90 uppercase tracking-widest">{label}</span>
          </button>
      );

      return (
         <div 
            ref={menuRef}
            className="fixed z-[100] w-[280px] bg-[#121212] border border-white/10 rounded-2xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.9)] backdrop-blur-3xl animate-in fade-in zoom-in-95 duration-200 text-white overflow-hidden ring-1 ring-white/5 flex flex-col"
            style={{ 
                top: menuPosition.y,
                left: menuPosition.x 
            }}
         >
             <div className="p-4 pb-2 space-y-1">
                 <div className="px-3 text-[10px] font-bold text-white/30 uppercase tracking-widest mb-2">Menu Options</div>
                 <MenuItem icon={Link} label="Open" onClick={() => { setInfoViewColor(c); setActiveMenuId(null); }} />
                 <MenuItem icon={Eye} label="Quick View" onClick={() => { setQuickViewColor(c); setActiveMenuId(null); }} className="bg-[var(--mid-blue)]/10 border border-[var(--mid-blue)]/20 text-[var(--light-blue)] hover:bg-[var(--mid-blue)]/20 shadow-inner" iconColor="text-[var(--light-blue)]" />
                 <MenuItem icon={Scan} label="View Fullscreen" onClick={() => { setFullscreenColor(c.hex); setActiveMenuId(null); }} />
                 <MenuItem icon={Info} label="View Info" onClick={() => { setInfoViewColor(c); setActiveMenuId(null); }} iconColor="text-yellow-500/80" />
             </div>

             <div className="h-px bg-white/5 mx-4 my-1"></div>

             <div className="p-4 py-2 space-y-1">
                 <div className="px-3 text-[10px] font-bold text-white/30 uppercase tracking-widest mb-2">Extra Options</div>
                 <MenuItem icon={Plus} label="New" onClick={() => { onNavigate?.(AppView.GENERATOR); setActiveMenuId(null); }} />
                 <MenuItem icon={MessageSquare} label="Chat with Color Bot" onClick={() => { onNavigate?.(AppView.COLOR_BOT); setActiveMenuId(null); }} />
             </div>

             <div className="h-px bg-white/5 mx-4 my-1"></div>

             <div className="p-4 pt-2">
                 <div className="px-3 text-[10px] font-bold text-white/30 uppercase tracking-widest mb-3">Copy As</div>
                 <div className="grid grid-cols-2 gap-2">
                     <CopyItem label="URL" value={url} />
                     <CopyItem label="HEX" value={c.hex} />
                     <CopyItem label="RGB" value={rgbStr} />
                     <CopyItem label="HSL" value={hslStr} />
                     <CopyItem label="HSB" value={hsvStr} />
                     <CopyItem label="LAB" value={labStr} />
                     <CopyItem label="CMYK" value={cmykStr} full />
                 </div>
             </div>

             <div className="p-4 pt-0 mt-auto pb-5">
                 <button 
                    onClick={() => saveColor(c)}
                    className="w-full bg-[#0055ff] hover:bg-[#0044cc] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98] border border-white/10"
                 >
                     <Save size={18} strokeWidth={2.5} /> Save to Collection
                 </button>
             </div>
         </div>
      );
  }

  // --- Modal Rendering ---
  const renderQuickView = () => {
      if (!quickViewColor) return null;
      return (
          <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={() => setQuickViewColor(null)}>
              <div className="bg-[#121212] border border-white/10 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden relative transform transition-all" onClick={e => e.stopPropagation()}>
                  <div className="h-48 w-full relative" style={{backgroundColor: quickViewColor.hex}}>
                      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>
                      <button onClick={() => setQuickViewColor(null)} className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors backdrop-blur-md">
                          <X size={20} />
                      </button>
                  </div>
                  <div className="p-8">
                      <h2 className="text-3xl font-bold text-white mb-1 font-display">{quickViewColor.name}</h2>
                      <p className="text-white/40 font-mono text-lg mb-6">{quickViewColor.hex}</p>
                      
                      <div className="flex gap-3">
                          <button onClick={() => { saveColor(quickViewColor); setQuickViewColor(null); }} className="flex-1 bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors">
                              Save Color
                          </button>
                          <button onClick={() => { setInfoViewColor(quickViewColor); setQuickViewColor(null); }} className="px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 transition-colors">
                              <Info size={20} />
                          </button>
                      </div>
                  </div>
              </div>
          </div>
      );
  };

  const renderInfoView = () => {
      if (!infoViewColor) return null;
      return (
          <div className="fixed inset-0 z-[130] flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setInfoViewColor(null)}>
              <div className="w-full max-w-lg bg-[#0a0a0a] h-full shadow-2xl animate-in slide-in-from-right duration-300 border-l border-white/10" onClick={e => e.stopPropagation()}>
                  <div className="h-full flex flex-col">
                      <div className="h-64 relative" style={{backgroundColor: infoViewColor.hex}}>
                          <button onClick={() => setInfoViewColor(null)} className="absolute top-6 left-6 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors backdrop-blur-md">
                              <ArrowRight size={20} className="rotate-180" />
                          </button>
                      </div>
                      <div className="p-8 flex-1">
                          <h2 className="text-4xl font-bold text-white font-display mb-2">{infoViewColor.name}</h2>
                          <p className="text-2xl text-white/60 font-mono mb-8">{infoViewColor.hex}</p>
                          <div className="space-y-4">
                              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                  <div className="text-xs text-white/40 uppercase tracking-widest mb-1">RGB</div>
                                  <div className="font-mono text-white">{hexToRgb(infoViewColor.hex)?.r}, {hexToRgb(infoViewColor.hex)?.g}, {hexToRgb(infoViewColor.hex)?.b}</div>
                              </div>
                              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                  <div className="text-xs text-white/40 uppercase tracking-widest mb-1">Generated</div>
                                  <div className="font-medium text-white">Gemini Color Engine</div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      );
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
       <div className="w-full max-w-[1800px] mx-auto">
         {/* Header */}
         <div className="glass-card p-10 mb-8 flex flex-col md:flex-row justify-between items-start gap-8 relative overflow-hidden bg-gradient-to-r from-[#0a0a0a] to-[#121212]">
             <div className="relative z-10 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-white/60 mb-3">
                     <Palette size={12} className="text-[var(--light-blue)]" /> Master Collection
                </div>
                <h1 className="text-4xl font-bold text-white mb-2 font-display">List of Colors</h1>
                <p className="text-white/60 text-lg leading-relaxed">
                    Browse and manage 500+ curated color definitions.
                </p>
             </div>
             <div className="relative z-10 w-full md:w-auto group mt-auto">
                 <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[var(--light-blue)] transition-colors" size={18} />
                 <input 
                    type="text" 
                    placeholder="Search 500+ colors..." 
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full md:w-80 pl-12 pr-4 py-4 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[var(--light-blue)] focus:bg-white/5 transition-all shadow-inner"
                 />
             </div>
         </div>

         {/* Content Grid */}
         <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 pb-20">
             {filteredColors.map((color) => {
                 const isActive = activeMenuId === color.id;
                 return (
                     <div 
                        key={color.id} 
                        className={`
                            group relative bg-[#0A0A0A] rounded-[24px] overflow-hidden flex flex-col transition-all duration-300
                            ${isActive 
                                ? 'border-[var(--mid-blue)] ring-2 ring-[var(--mid-blue)]/50 shadow-[0_0_40px_rgba(99,102,241,0.2)] z-30 scale-[1.02]' 
                                : 'border border-white/5 hover:border-white/20 hover:shadow-2xl hover:-translate-y-1 z-10'}
                        `}
                     >
                         {/* Color Preview - Top Part */}
                         <div 
                            className="h-44 w-full relative cursor-pointer overflow-hidden"
                            onClick={() => { setQuickViewColor(color); }}
                            style={{backgroundColor: color.hex}}
                         >
                             <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                         </div>
                         
                         {/* Info Footer - Bottom Part */}
                         <div className="p-5 bg-[#121212] flex items-center justify-between border-t border-white/5 relative z-20 h-[88px]">
                             <div className="flex flex-col min-w-0 pr-2">
                                 <span className="text-xl font-bold text-white font-mono tracking-tight leading-none mb-1.5 truncate" title={color.hex}>{color.hex}</span>
                                 <span className="text-xs text-white/50 font-medium truncate" title={color.name}>{color.name}</span>
                             </div>
                             
                             <button 
                                onClick={(e) => handleMenuOpen(color.id, e)}
                                className={`
                                    w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 shrink-0
                                    ${isActive 
                                        ? 'bg-white text-black shadow-lg rotate-90' 
                                        : 'bg-white/5 text-white/60 hover:bg-white hover:text-black border border-white/5'}
                                `}
                             >
                                 <MoreHorizontal size={18} />
                             </button>
                         </div>
                     </div>
                 );
             })}
         </div>

         {/* Advanced Context Menu */}
         {activeMenuId && renderMenu()}

         {/* Fullscreen Modal */}
         {fullscreenColor && (
             <div 
                className="fixed inset-0 z-[150] flex flex-col items-center justify-center animate-in fade-in duration-300"
                style={{ backgroundColor: fullscreenColor }}
             >
                 <div className="absolute top-8 right-8">
                     <button onClick={() => setFullscreenColor(null)} className="px-6 py-3 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white font-bold transition-all border border-white/10 shadow-xl">
                         Close
                     </button>
                 </div>
                 <h1 className="text-[12vw] font-bold font-mono text-white/90 drop-shadow-2xl select-all tracking-tighter">{fullscreenColor}</h1>
             </div>
         )}

         {/* Other Modals */}
         {renderQuickView()}
         {renderInfoView()}

         {/* Toast */}
         {copied && (
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-[#121212] text-white px-6 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center gap-3 z-[200] animate-in slide-in-from-bottom-5 fade-in duration-300 border border-white/10 ring-1 ring-white/5">
                <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-black">
                    <Check size={12} strokeWidth={4} />
                </div>
                <span className="text-sm font-bold">Copied {copied}</span>
            </div>
         )}
       </div>
    </div>
  );
};
