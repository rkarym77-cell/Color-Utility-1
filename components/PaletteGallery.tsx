
import React, { useState, useRef, useEffect } from 'react';
import { ThemeMode, Palette, Language, AppView } from '../types';
import { 
  X, Search, Heart, Download, Filter, ArrowDownUp, Sparkles, Copy, Check, Eye, MoreVertical, 
  ExternalLink, Maximize, MessageSquare, Zap, Layout, Monitor, Contrast, Palette as PaletteIcon,
  ChevronRight, Code, FileJson, Share2, Grid, Layers, Lightbulb, Type, Printer, Image as ImageIcon,
  FileCode, Terminal, Hash, Smartphone, RefreshCcw, Info
} from 'lucide-react';
import { t } from '../utils/translations';
import { getContrastRatio, hexToHsv, rgbToHsl, hexToRgb, rgbToCmyk, rgbToLab, getColorName, generateTintsAndShades } from '../utils/colorUtils';

interface PaletteGalleryProps {
  mode: ThemeMode;
  generatedPalettes: Palette[];
  language: Language;
  onNavigate: (view: AppView, data?: any) => void;
  onSave: (palette: Palette) => void;
}

const STATIC_PALETTES: Palette[] = [
  { id: '1', name: "Neon Nights", description: "Cyberpunk aesthetic", colors: ["#0b0c10", "#1f2833", "#c5c6c7", "#66fcf1", "#45a29e"], likes: 124 },
  { id: '2', name: "Sunset Drive", description: "Warm evening tones", colors: ["#2d4059", "#ea5455", "#f07b3f", "#ffd460", "#f4f4f4"], likes: 89 },
  { id: '3', name: "Oceanic Deep", description: "Calm water vibes", colors: ["#1a1a2e", "#16213e", "#0f3460", "#e94560", "#f1f1f1"], likes: 256 },
  { id: '4', name: "Forest Mist", description: "Natural greens", colors: ["#2c3e50", "#34495e", "#2ecc71", "#27ae60", "#ecf0f1"], likes: 67 },
  { id: '5', name: "Berry Burst", description: "Rich fruity colors", colors: ["#8e44ad", "#9b59b6", "#2980b9", "#3498db", "#ecf0f1"], likes: 142 },
  { id: '6', name: "Golden Hour", description: "Soft sunlight", colors: ["#f1c40f", "#f39c12", "#e67e22", "#d35400", "#ecf0f1"], likes: 93 },
];

type SortOption = 'likes' | 'name' | 'newest';

export const PaletteGallery: React.FC<PaletteGalleryProps> = ({ mode, generatedPalettes, language, onNavigate, onSave }) => {
  const [selectedInfoPalette, setSelectedInfoPalette] = useState<Palette | null>(null); // View Info (Rich)
  const [selectedQuickPalette, setSelectedQuickPalette] = useState<Palette | null>(null); // Quick View (Technical)
  const [selectedExportPalette, setSelectedExportPalette] = useState<Palette | null>(null); // Export Modal
  const [fullscreenPalette, setFullscreenPalette] = useState<Palette | null>(null);
  const [variationPalette, setVariationPalette] = useState<Palette | null>(null);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('likes');
  const [likedPalettes, setLikedPalettes] = useState<Record<string, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>({});
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  
  // Context Menu State
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const [activeSubmenu, setActiveSubmenu] = useState<'none' | 'copy' | 'tools'>('none');
  const menuRef = useRef<HTMLDivElement>(null);

  const allPalettes = [...generatedPalettes, ...STATIC_PALETTES];

  const filteredPalettes = allPalettes.filter(palette => 
    palette.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    palette.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedPalettes = [...filteredPalettes].sort((a, b) => {
    const idA = a.id || a.name;
    const idB = b.id || b.name;
    const countA = likeCounts[idA] !== undefined ? likeCounts[idA] : (a.likes || 0);
    const countB = likeCounts[idB] !== undefined ? likeCounts[idB] : (b.likes || 0);

    if (sortBy === 'likes') return countB - countA;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'newest') return allPalettes.indexOf(a) - allPalettes.indexOf(b);
    return 0;
  });

  // --- Handlers ---

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
        setActiveSubmenu('none');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleLike = (e: React.MouseEvent, palette: Palette) => {
    e.stopPropagation();
    const id = palette.id || palette.name; 
    const isLiked = likedPalettes[id];
    setLikedPalettes(prev => ({ ...prev, [id]: !isLiked }));
    setLikeCounts(prev => {
        const currentCount = prev[id] !== undefined ? prev[id] : (palette.likes || 0);
        return { ...prev, [id]: isLiked ? currentCount - 1 : currentCount + 1 };
    });
    
    // Trigger Save on "Like" if not already liked (Simulating Add to Collection)
    if (!isLiked) {
        onSave(palette);
    }
  };

  const handleMenuOpen = (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      e.preventDefault();
      const rect = e.currentTarget.getBoundingClientRect();
      const menuWidth = 256; // 16rem = 256px
      const gap = 8;
      
      // Professional Positioning:
      // Align the RIGHT edge of the menu with the RIGHT edge of the button
      let x = rect.right - menuWidth; 
      let y = rect.bottom + gap;
      
      // Left edge guard (if screen is too narrow)
      if (x < 10) x = rect.left;
      
      // Bottom edge guard - Flip up if close to bottom
      const estimatedHeight = 480; // Rough height of full menu
      if (y + estimatedHeight > window.innerHeight) {
          y = rect.top - estimatedHeight - gap;
      }

      setMenuPosition({ x, y });
      setActiveMenuId(id);
      setActiveSubmenu('none');
  };

  const handleCopy = (text: string) => {
      navigator.clipboard.writeText(text);
      setActiveMenuId(null);
      setCopiedCode(text);
      setTimeout(() => setCopiedCode(null), 1500);
  };

  const openInNewTab = (palette: Palette) => {
      // Simulate generic route or query param
      window.open(`/?palette=${palette.id || palette.name}`, '_blank');
      setActiveMenuId(null);
  };

  // --- Renderers ---

  const QuickViewModal = () => {
      if (!selectedQuickPalette) return null;
      
      return (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={() => setSelectedQuickPalette(null)}>
              <div className="bg-[#121212] border border-white/10 rounded-3xl shadow-2xl w-full max-w-5xl overflow-hidden max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                  <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#1a1a1a]">
                      <div>
                          <h2 className="text-2xl font-bold text-white font-display flex items-center gap-3">
                              {selectedQuickPalette.name}
                              <span className="text-xs px-2 py-1 rounded bg-white/10 text-white/50 border border-white/5 font-mono">Quick View</span>
                          </h2>
                      </div>
                      <div className="flex items-center gap-2">
                          {/* Tertiary Action List within Modal */}
                          <div className="relative group">
                              <button className="p-2 hover:bg-white/10 rounded-full text-white/60 hover:text-white transition-colors">
                                  <MoreVertical size={20} />
                              </button>
                              <div className="absolute right-0 top-full mt-2 w-48 bg-[#181818] border border-white/10 rounded-xl shadow-xl py-2 hidden group-hover:block z-50">
                                  <button onClick={() => { openInNewTab(selectedQuickPalette); setSelectedQuickPalette(null); }} className="w-full text-left px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5">Open</button>
                                  <button onClick={() => { setSelectedInfoPalette(selectedQuickPalette); setSelectedQuickPalette(null); }} className="w-full text-left px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5">View Full Info</button>
                                  <button onClick={() => { onNavigate(AppView.PALETTE_BUILDER, selectedQuickPalette); setSelectedQuickPalette(null); }} className="w-full text-left px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5">Open in Generator</button>
                                  <button onClick={() => { onNavigate(AppView.COLOR_BOT); setSelectedQuickPalette(null); }} className="w-full text-left px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5">Chat with Bot</button>
                                  <div className="h-px bg-white/5 my-1"></div>
                                  <button onClick={() => { setSelectedExportPalette(selectedQuickPalette); setSelectedQuickPalette(null); }} className="w-full text-left px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5">Export</button>
                              </div>
                          </div>
                          <button onClick={() => setSelectedQuickPalette(null)} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
                              <X size={20} />
                          </button>
                      </div>
                  </div>
                  
                  <div className="overflow-auto p-0 bg-[#0a0a0a] custom-scrollbar flex-1">
                      <table className="w-full text-left border-collapse">
                          <thead className="bg-[#151515] sticky top-0 z-10 shadow-sm">
                              <tr>
                                  {['Swatch', 'Name', 'HEX', 'HSB', 'HSL', 'RGB', 'CMYK', 'LAB'].map(h => (
                                      <th key={h} className="p-4 text-xs font-bold text-white/40 uppercase tracking-widest border-b border-white/10">{h}</th>
                                  ))}
                              </tr>
                          </thead>
                          <tbody>
                              {selectedQuickPalette.colors.map((c, i) => {
                                  const rgb = hexToRgb(c) || {r:0,g:0,b:0};
                                  const hsv = hexToHsv(c);
                                  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
                                  const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);
                                  const lab = rgbToLab(rgb.r, rgb.g, rgb.b);
                                  const name = getColorName(c);
                                  
                                  return (
                                      <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                          <td className="p-4 pl-6">
                                              <div className="w-12 h-12 rounded-xl shadow-inner border border-white/10 transform group-hover:scale-110 transition-transform cursor-pointer" style={{background: c}} onClick={() => handleCopy(c)}></div>
                                          </td>
                                          <td className="p-4 font-medium text-white select-all">{name}</td>
                                          <td className="p-4 font-mono text-[var(--light-blue)] cursor-pointer hover:underline" onClick={() => handleCopy(c)}>{c}</td>
                                          <td className="p-4 font-mono text-white/60 text-sm cursor-pointer hover:text-white" onClick={() => handleCopy(`${hsv.h}, ${hsv.s}, ${hsv.v}`)}>{hsv.h}°, {hsv.s}%, {hsv.v}%</td>
                                          <td className="p-4 font-mono text-white/60 text-sm cursor-pointer hover:text-white" onClick={() => handleCopy(`${hsl.h}, ${hsl.s}, ${hsl.l}`)}>{hsl.h}°, {hsl.s}%, {hsl.l}%</td>
                                          <td className="p-4 font-mono text-white/60 text-sm cursor-pointer hover:text-white" onClick={() => handleCopy(`${rgb.r}, ${rgb.g}, ${rgb.b}`)}>{rgb.r}, {rgb.g}, {rgb.b}</td>
                                          <td className="p-4 font-mono text-white/60 text-sm cursor-pointer hover:text-white" onClick={() => handleCopy(`${cmyk.c}, ${cmyk.m}, ${cmyk.y}, ${cmyk.k}`)}>{cmyk.c}, {cmyk.m}, {cmyk.y}, {cmyk.k}</td>
                                          <td className="p-4 font-mono text-white/60 text-sm cursor-pointer hover:text-white" onClick={() => handleCopy(`${lab.l}, ${lab.a}, ${lab.b}`)}>{lab.l}, {lab.a}, {lab.b}</td>
                                      </tr>
                                  );
                              })}
                          </tbody>
                      </table>
                  </div>
                  
                  {copiedCode && (
                      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur border border-white/10 px-6 py-2 rounded-full text-white text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
                          <Check size={16} className="text-green-400" /> Copied {copiedCode}
                      </div>
                  )}
              </div>
          </div>
      );
  };

  const ViewInfoModal = () => {
      if (!selectedInfoPalette) return null;
      // Mock Data Generation
      const contrastWhite = getContrastRatio(selectedInfoPalette.colors[0], '#FFFFFF');
      const contrastBlack = getContrastRatio(selectedInfoPalette.colors[0], '#000000');
      const psychology = "This palette evokes a sense of modern professionalism and clarity. The primary tones suggest reliability, while the accents provide a burst of creative energy suitable for tech and design brands.";
      
      return (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-300" onClick={() => setSelectedInfoPalette(null)}>
              <div className="bg-[#0f0f0f] border border-white/10 rounded-[32px] shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col overflow-hidden" onClick={e => e.stopPropagation()}>
                  
                  {/* Header */}
                  <div className="p-8 pb-0 flex justify-between items-start">
                      <div>
                          <h2 className="text-4xl font-bold text-white font-display mb-2">{selectedInfoPalette.name}</h2>
                          <p className="text-white/60 text-lg">{selectedInfoPalette.description}</p>
                      </div>
                      <button onClick={() => setSelectedInfoPalette(null)} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors">
                          <X size={24} />
                      </button>
                  </div>

                  {/* Scrollable Content */}
                  <div className="flex-1 overflow-y-auto p-8 space-y-12 custom-scrollbar">
                      
                      {/* Visual Strip */}
                      <div className="h-48 rounded-2xl overflow-hidden flex shadow-2xl ring-1 ring-white/10">
                          {selectedInfoPalette.colors.map((c, i) => (
                              <div key={i} className="flex-1 h-full relative group cursor-pointer" style={{background: c}} onClick={() => handleCopy(c)}>
                                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                                      <span className="font-mono font-bold text-white drop-shadow-md">{c}</span>
                                  </div>
                              </div>
                          ))}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          {/* Colors Detail */}
                          <div className="space-y-6">
                              <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4">Color Breakdown</h3>
                              <div className="space-y-4">
                                  {selectedInfoPalette.colors.map((c, i) => (
                                      <div key={i} className="flex items-center gap-4">
                                          <div className="w-12 h-12 rounded-xl shadow-inner border border-white/10" style={{background: c}}></div>
                                          <div>
                                              <div className="font-bold text-white">{getColorName(c)}</div>
                                              <div className="text-xs text-white/40 font-mono">{c} • RGB({hexToRgb(c)?.r}, {hexToRgb(c)?.g}, {hexToRgb(c)?.b})</div>
                                          </div>
                                      </div>
                                  ))}
                              </div>
                          </div>

                          {/* Psychology & Usage */}
                          <div className="space-y-8">
                              <div>
                                  <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4 mb-4 flex items-center gap-2">
                                      <Lightbulb size={20} className="text-yellow-400" /> Psychology & Meaning
                                  </h3>
                                  <p className="text-white/70 leading-relaxed text-sm">
                                      {psychology}
                                  </p>
                              </div>

                              <div>
                                  <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4 mb-4 flex items-center gap-2">
                                      <Layout size={20} className="text-blue-400" /> Suggested Usage
                                  </h3>
                                  <div className="flex flex-wrap gap-2">
                                      {['Web Design', 'Mobile Apps', 'Branding', 'SaaS Dashboards', 'Marketing'].map(tag => (
                                          <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-white/80">
                                              {tag}
                                          </span>
                                      ))}
                                  </div>
                              </div>

                              <div>
                                  <h3 className="text-xl font-bold text-white border-b border-white/10 pb-4 mb-4 flex items-center gap-2">
                                      <Contrast size={20} className="text-purple-400" /> Accessibility Snapshot
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4">
                                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                          <span className="text-xs text-white/40 uppercase">On White</span>
                                          <div className="text-2xl font-bold text-white">{contrastWhite}:1</div>
                                          <span className={`text-xs font-bold ${contrastWhite > 4.5 ? 'text-green-400' : 'text-red-400'}`}>{contrastWhite > 4.5 ? 'Pass AA' : 'Fail AA'}</span>
                                      </div>
                                      <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                                          <span className="text-xs text-white/40 uppercase">On Black</span>
                                          <div className="text-2xl font-bold text-white">{contrastBlack}:1</div>
                                          <span className={`text-xs font-bold ${contrastBlack > 4.5 ? 'text-green-400' : 'text-red-400'}`}>{contrastBlack > 4.5 ? 'Pass AA' : 'Fail AA'}</span>
                                      </div>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      );
  };

  const ExportModal = () => {
      if (!selectedExportPalette) return null;
      const palette = selectedExportPalette;

      const items = [
          { icon: ExternalLink, label: "URL", action: () => handleCopy(window.location.origin + '/?palette=' + palette.id) },
          { icon: FileCode, label: "CSS", action: () => handleCopy(`:root {\n${palette.colors.map((c, i) => `  --color-${i+1}: ${c};`).join('\n')}\n}`) },
          { icon: FileJson, label: "JSON", action: () => handleCopy(JSON.stringify(palette.colors)) },
          { icon: Hash, label: "SCSS", action: () => handleCopy(`$palette: (\n${palette.colors.map((c) => `  '${c}'`).join(',\n')}\n);`) },
          { icon: Terminal, label: "Tailwind", action: () => handleCopy(`colors: {\n${palette.colors.map((c, i) => `  'brand-${(i+1)*100}': '${c}',`).join('\n')}\n}`) },
          { icon: ImageIcon, label: "SVG Code", action: () => handleCopy(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 100">${palette.colors.map((c, i) => `<rect x="${i*100}" width="100" height="100" fill="${c}" />`).join('')}</svg>`) },
          { icon: Printer, label: "ASE (Adobe)", action: () => alert("ASE Download initiated") }, // Mock
          { icon: Share2, label: "Embed", action: () => handleCopy(`<iframe src="${window.location.origin}/embed/${palette.id}" width="100%" height="200"></iframe>`) }
      ];

      return (
          <div className="fixed inset-0 z-[220] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in zoom-in-95 duration-200" onClick={() => setSelectedExportPalette(null)}>
              <div className="bg-[#181818] border border-white/10 rounded-2xl shadow-2xl w-full max-w-lg p-8" onClick={e => e.stopPropagation()}>
                  <div className="flex justify-between items-center mb-8">
                      <h2 className="text-2xl font-bold text-white">Export Palette</h2>
                      <button onClick={() => setSelectedExportPalette(null)}><X size={20} className="text-white/50 hover:text-white" /></button>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {items.map((item, idx) => (
                          <button 
                            key={idx} 
                            onClick={item.action}
                            className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[var(--mid-blue)] transition-all group"
                          >
                              <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center text-white/70 group-hover:text-[var(--light-blue)] group-hover:scale-110 transition-all">
                                  <item.icon size={20} />
                              </div>
                              <span className="text-sm font-medium text-white/80">{item.label}</span>
                          </button>
                      ))}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-white/5 text-center">
                      <p className="text-white/40 text-xs">Clicking an option will copy the code or start a download.</p>
                  </div>
              </div>
          </div>
      );
  }

  const FullscreenView = () => {
      if (!fullscreenPalette) return null;
      return (
          <div className="fixed inset-0 z-[250] flex flex-col animate-in fade-in duration-300">
              <div className="flex-1 flex flex-col md:flex-row">
                  {fullscreenPalette.colors.map((c, i) => (
                      <div 
                        key={i} 
                        className="flex-1 relative group cursor-pointer" 
                        style={{background: c}}
                        onClick={() => handleCopy(c)}
                      >
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="bg-black/20 backdrop-blur-md text-white font-mono text-xl px-4 py-2 rounded-xl">{c}</span>
                          </div>
                      </div>
                  ))}
              </div>
              <button 
                onClick={() => setFullscreenPalette(null)} 
                className="absolute top-6 right-6 p-3 bg-black/20 hover:bg-black/40 rounded-full text-white backdrop-blur-md transition-colors border border-white/10"
              >
                  <X size={24} />
              </button>
          </div>
      );
  };

  const ContextMenu = () => {
      if (!activeMenuId) return null;
      const palette = filteredPalettes.find(p => (p.id || p.name) === activeMenuId);
      if (!palette) return null;

      const MenuItem = ({ icon: Icon, label, onClick, hasSubmenu = false, submenuType = 'none' as const, danger = false }: any) => (
          <button 
            onClick={(e) => {
                if (hasSubmenu) {
                    e.stopPropagation();
                    setActiveSubmenu(activeSubmenu === submenuType ? 'none' : submenuType);
                } else {
                    onClick();
                }
            }}
            className={`w-full text-left px-4 py-2.5 hover:bg-white/10 flex items-center justify-between text-sm transition-colors group relative ${danger ? 'text-red-400 hover:text-red-300' : 'text-white/80 hover:text-white'} ${(hasSubmenu && activeSubmenu === submenuType) ? 'bg-white/10 text-white' : ''}`}
          >
              <div className="flex items-center gap-3">
                  <Icon size={16} className={danger ? "text-red-400" : "text-white/40 group-hover:text-white"} /> 
                  <span>{label}</span>
              </div>
              {hasSubmenu && <ChevronRight size={14} className="text-white/20" />}
          </button>
      );

      return (
          <div 
            ref={menuRef}
            className="fixed z-[150] w-64 bg-[#121212] border border-white/10 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] py-2 animate-in fade-in zoom-in-95 duration-200 ring-1 ring-white/5"
            style={{ top: menuPosition.y, left: menuPosition.x }}
          >
              {/* Primary Actions */}
              <MenuItem icon={ExternalLink} label="Open" onClick={() => openInNewTab(palette)} />
              <MenuItem icon={Zap} label="Open in generator" onClick={() => { onNavigate(AppView.PALETTE_BUILDER, palette); setActiveMenuId(null); }} />
              
              <div className="h-px bg-white/5 my-1"></div>
              
              {/* View Actions */}
              <MenuItem icon={Eye} label="Quick view" onClick={() => { setSelectedQuickPalette(palette); setActiveMenuId(null); }} />
              <MenuItem icon={Layout} label="View info" onClick={() => { setSelectedInfoPalette(palette); setActiveMenuId(null); }} />
              
              <div className="h-px bg-white/5 my-1"></div>
              
              {/* AI & Chat */}
              <MenuItem icon={MessageSquare} label="Chat with Color Bot" onClick={() => { onNavigate(AppView.COLOR_BOT, palette); setActiveMenuId(null); }} />
              
              <div className="relative">
                  <MenuItem 
                    icon={Copy} 
                    label="Copy as..." 
                    hasSubmenu 
                    submenuType="copy"
                  />
                  {activeSubmenu === 'copy' && (
                      <div className="absolute left-full top-0 ml-2 w-48 bg-[#151515] border border-white/10 rounded-xl shadow-2xl py-1 z-[160] animate-in slide-in-from-left-2 fade-in">
                          <MenuItem icon={ExternalLink} label="URL" onClick={() => handleCopy(window.location.origin + '/?palette=' + palette.id)} />
                          <MenuItem icon={FileJson} label="JSON Array" onClick={() => handleCopy(JSON.stringify(palette.colors))} />
                          <MenuItem icon={Code} label="CSS Vars" onClick={() => handleCopy(`:root {\n${palette.colors.map((c, i) => `  --color-${i+1}: ${c};`).join('\n')}\n}`)} />
                          <MenuItem icon={Hash} label="SCSS" onClick={() => handleCopy(`$palette: (\n${palette.colors.map((c) => `  '${c}'`).join(',\n')}\n);`)} />
                          <MenuItem icon={Terminal} label="Tailwind" onClick={() => handleCopy(`colors: {\n${palette.colors.map((c, i) => `  'brand-${(i+1)*100}': '${c}',`).join('\n')}\n}`)} />
                      </div>
                  )}
              </div>

              <MenuItem icon={Download} label="Export" onClick={() => { setSelectedExportPalette(palette); setActiveMenuId(null); }} />
              
              <div className="relative">
                  <MenuItem 
                    icon={Grid} 
                    label="More tools" 
                    hasSubmenu 
                    submenuType="tools"
                  />
                  {activeSubmenu === 'tools' && (
                      <div className="absolute left-full top-0 ml-2 w-56 bg-[#151515] border border-white/10 rounded-xl shadow-2xl py-1 z-[160] animate-in slide-in-from-left-2 fade-in">
                          <MenuItem icon={PaletteIcon} label="View variations" onClick={() => { setVariationPalette(palette); setActiveMenuId(null); }} />
                          <MenuItem icon={Contrast} label="Check contrast" onClick={() => { onNavigate(AppView.CONTRAST_CHECKER, palette); setActiveMenuId(null); }} />
                          <MenuItem icon={Monitor} label="Visualize colors" onClick={() => { onNavigate(AppView.VISUALIZER, palette); setActiveMenuId(null); }} />
                      </div>
                  )}
              </div>

              <div className="h-px bg-white/5 my-1"></div>
              
              <MenuItem icon={Heart} label="Save" onClick={(e: any) => { toggleLike(e, palette); setActiveMenuId(null); }} />
          </div>
      );
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-[1600px] mx-auto pb-20 pt-4 px-2">
        {/* Header & Controls */}
        <div className="glass-card p-6 md:p-10 mb-10 flex flex-col gap-6 md:gap-8 relative overflow-hidden bg-gradient-to-r from-[#0a0a0a] to-[#121212]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--mid-blue)] opacity-10 blur-[80px] rounded-full pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 relative z-10">
              <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-main)] mb-2 flex items-center gap-3 font-display">
                    <Sparkles className="text-[var(--light-blue)]" />
                    {t("Community Gallery", language)}
                  </h2>
                  <p className="text-[var(--text-muted)] text-base md:text-lg">Discover, save, and export professionally curated palettes.</p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-glass border border-[var(--border-color)]">
                <span className="text-sm text-[var(--text-muted)] font-mono uppercase tracking-widest">Total</span>
                <span className="text-lg font-bold text-[var(--text-main)]">{filteredPalettes.length}</span>
              </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 relative z-10 w-full">
            <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-muted)]" />
                <input
                    type="text"
                    className="w-full pl-12 pr-4 py-4 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--mid-blue)] focus:bg-brand-glass-strong transition-all"
                    placeholder={t("Search", language)}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            
            <div className="flex items-center gap-2 bg-[var(--bg-input)] border border-[var(--border-color)] rounded-xl px-4 relative w-full md:w-[200px]">
                <Filter size={18} className="text-[var(--text-muted)]" />
                <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full bg-transparent text-[var(--text-main)] py-4 focus:outline-none cursor-pointer appearance-none"
                >
                    <option value="likes" className="bg-[var(--bg-card)]">{t("Most Popular", language)}</option>
                    <option value="newest" className="bg-[var(--bg-card)]">{t("Newest Added", language)}</option>
                    <option value="name" className="bg-[var(--bg-card)]">{t("Name", language)} (A-Z)</option>
                </select>
                <ArrowDownUp size={16} className="absolute right-4 text-[var(--text-muted)] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Gallery Grid - New Visual Unit Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {sortedPalettes.length > 0 ? (
            sortedPalettes.map((palette, idx) => {
              const id = palette.id || palette.name;
              const isLiked = likedPalettes[id];
              const count = likeCounts[id] !== undefined ? likeCounts[id] : (palette.likes || 0);

              return (
                <div key={idx} className="group flex flex-col gap-4">
                  {/* The Palette Strip (Visual Unit) */}
                  <div className="h-40 w-full flex rounded-[24px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 ring-1 ring-white/5 cursor-pointer transform hover:-translate-y-1 bg-[#0A0A0A]">
                    {palette.colors.map((color, i) => (
                        <div 
                            key={i} 
                            className="flex-1 h-full relative group/color transition-all duration-300"
                            style={{ backgroundColor: color }}
                            onClick={() => handleCopy(color)}
                            title={color}
                        >
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/10 opacity-0 group-hover/color:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-[10px] font-mono text-white/90 bg-black/40 px-1 py-0.5 rounded backdrop-blur-sm">{color}</span>
                            </div>
                        </div>
                    ))}
                  </div>
                  
                  {/* Integrated Interactive Footer */}
                  <div className="flex items-center justify-between px-2">
                    <div className="flex flex-col">
                        {/* Name triggers details/info view */}
                        <h3 className="text-lg font-bold text-[var(--text-main)] leading-tight group-hover:text-[var(--light-blue)] transition-colors cursor-pointer" onClick={() => setSelectedInfoPalette(palette)}>
                            {palette.name}
                        </h3>
                        {/* Heart triggers Save */}
                        <button 
                            onClick={(e) => toggleLike(e, palette)}
                            className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] hover:text-pink-500 transition-colors w-fit mt-1 group/like"
                        >
                            <Heart size={14} className={`transition-transform duration-300 group-hover/like:scale-110 ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
                            <span>{(count).toLocaleString()}</span>
                        </button>
                    </div>

                    <div className="flex items-center gap-1">
                        {/* Eye triggers Quick Info Modal */}
                        <button 
                            onClick={() => setSelectedQuickPalette(palette)}
                            className="w-8 h-8 rounded-full bg-transparent hover:bg-white/5 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--light-blue)] transition-colors"
                            title="Quick Info"
                        >
                            <Eye size={18} />
                        </button>
                        {/* Three Dots triggers Context Menu */}
                        <button 
                            onClick={(e) => handleMenuOpen(e, id)}
                            className={`w-8 h-8 rounded-full bg-transparent hover:bg-white/5 flex items-center justify-center transition-colors ${activeMenuId === id ? 'text-white bg-white/10' : 'text-[var(--text-muted)] hover:text-white'}`}
                            title="More Actions"
                        >
                            <MoreVertical size={18} />
                        </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-32 text-center text-[var(--text-muted)] glass-card">
              <div className="w-20 h-20 bg-brand-glass rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                 <Search size={32} />
              </div>
              <p className="text-xl font-medium text-[var(--text-main)] mb-2">{t("No palettes found", language)}</p>
              <p className="text-sm mb-6">Try adjusting your search filters to find what you need.</p>
              <button onClick={() => setSearchQuery('')} className="text-[var(--light-blue)] hover:underline">
                {t("Clear", language)} all filters
              </button>
            </div>
          )}
        </div>

        {/* Modals & Menus */}
        <QuickViewModal />
        <ViewInfoModal />
        <ExportModal />
        <FullscreenView />
        <ContextMenu />

      </div>
    </div>
  );
};
