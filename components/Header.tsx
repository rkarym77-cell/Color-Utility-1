

import React, { useState, useEffect, useRef } from 'react';
import { AppView, Language } from '../types';
import { Menu, Moon, Sun, ChevronDown, ArrowLeft, ExternalLink, Zap } from 'lucide-react';
import { t } from '../utils/translations';
import { TOOLS } from '../utils/navigation';

// Vibrant colors for each tool for the "Large" items
const TOOL_COLORS: Record<string, string> = {
  [AppView.GENERATOR]: '#3B82F6', // Blue
  [AppView.PALETTE_BUILDER]: '#8B5CF6', // Violet
  [AppView.GRADIENT]: '#EC4899', // Pink
  [AppView.HARMONY]: '#F59E0B', // Amber
  [AppView.COLOR_BOT]: '#10B981', // Emerald
  [AppView.BACKGROUND]: '#6366F1', // Indigo
  [AppView.BLEND]: '#F43F5E', // Rose
  [AppView.COLLAGE]: '#06B6D4', // Cyan
  [AppView.VISUALIZER]: '#84CC16', // Lime
  [AppView.CONTRAST_CHECKER]: '#EAB308', // Yellow
  [AppView.IMAGE_EXTRACTOR]: '#A855F7', // Purple
  [AppView.COLORIZER]: '#D946EF', // Fuchsia
  [AppView.SVG_RECOLOR]: '#F97316', // Orange
  [AppView.IMAGE_CONVERTER]: '#14B8A6', // Teal
  [AppView.GALLERY]: '#EF4444', // Red
  [AppView.CONVERTER]: '#64748B', // Slate
  [AppView.TAILWIND]: '#38BDF8', // Sky
  [AppView.STARTER_KITS]: '#6366F1', // Indigo
  [AppView.LIST_GRADIENTS]: '#C084FC', // Purple
  [AppView.LIST_COLORS]: '#F472B6', // Pink
  [AppView.FONTS]: '#22C55E', // Green
  [AppView.COLLECTIONS]: '#FB923C', // Orange
};

// Helper to find the original tool definition for description/icon
const getToolDef = (id: AppView) => TOOLS.find(t => t.id === id) || { description: 'Professional color tool', icon: Zap };

interface ToolItemProps {
    id: AppView;
    label: string;
    onClick: () => void;
}

const LargeToolItem: React.FC<ToolItemProps> = ({ id, label, onClick }) => {
    const def = getToolDef(id);
    const color = TOOL_COLORS[id] || '#fff';
    return (
        <button 
            onClick={onClick}
            className="w-full text-left group flex flex-col py-3 px-3 rounded-xl hover:bg-white/5 transition-all duration-200 border border-transparent hover:border-white/5"
        >
            <span className="font-bold text-base transition-colors group-hover:opacity-100 flex items-center gap-2" style={{ color: color }}>
                {label}
            </span>
            <span className="text-xs text-[var(--text-muted)] font-medium mt-1 line-clamp-1 opacity-60 group-hover:opacity-100 group-hover:text-white/80 transition-all">
                {def.description}
            </span>
        </button>
    );
};

const SmallToolLink: React.FC<ToolItemProps> = ({ id, label, onClick }) => (
    <button 
        onClick={onClick}
        className="w-full text-left py-2 px-3 text-sm font-medium text-[var(--text-muted)] hover:text-white hover:bg-white/5 rounded-lg transition-all flex items-center gap-3 group"
    >
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--border-color)] group-hover:bg-[var(--light-blue)] group-hover:shadow-[0_0_8px_var(--light-blue)] transition-all"></span>
        {label}
    </button>
);

interface HeaderProps {
  view: AppView;
  onNavigate: (view: AppView) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  language: Language;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ view, onNavigate, isDarkMode, onToggleTheme, language, onToggleSidebar }) => {
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toolsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = document.querySelector('main');
    const handleScroll = () => {
      if (main) {
        setIsScrolled(main.scrollTop > 10);
      }
    };
    if (main) setIsScrolled(main.scrollTop > 10);
    main?.addEventListener('scroll', handleScroll);
    
    const handleClickOutside = (event: MouseEvent) => {
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(event.target as Node)) {
        setIsToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      main?.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNav = (v: AppView) => {
    onNavigate(v);
    setIsToolsMenuOpen(false);
  };

  const isHome = view === AppView.HOME;

  // --- 4-Column Grid Configuration ---

  const COL_1 = [
    { id: AppView.GENERATOR, label: "Palette Generator AI" },
    { id: AppView.PALETTE_BUILDER, label: "Palette Builder" },
    { id: AppView.IMAGE_EXTRACTOR, label: "Image Picker" },
    { id: AppView.VISUALIZER, label: "UI Visualizer" },
    { id: AppView.TAILWIND, label: "Tailwind Colors" },
  ];

  const COL_2 = [
    { id: AppView.GALLERY, label: "Explore Palettes" },
    { id: AppView.CONTRAST_CHECKER, label: "Contrast Checker" },
    { id: AppView.CONVERTER, label: "Color Picker" },
    { id: AppView.COLOR_BOT, label: "Color Bot" },
  ];

  const COL_3 = [
    { id: AppView.LIST_COLORS, label: "List of Colors" },
    { id: AppView.LIST_GRADIENTS, label: "List of Gradients" },
    { id: AppView.GRADIENT, label: "Gradient Maker" },
    { id: AppView.BLEND, label: "Gradient Palette" },
    { id: AppView.IMAGE_CONVERTER, label: "Image Converter" },
    { id: AppView.SVG_RECOLOR, label: "SVG Recolor" },
    { id: AppView.COLLAGE, label: "Collage Maker" },
    { id: AppView.FONTS, label: "Free Fonts", key: "fonts-1" },
    { id: AppView.FONTS, label: "Font Generator", key: "fonts-2" }, 
  ];

  const COL_4 = [
    { id: AppView.HARMONY, label: "Harmony Engine" },
    { id: AppView.BACKGROUND, label: "Background Maker" },
    { id: AppView.COLORIZER, label: "Image Colorizer" },
    { id: AppView.STARTER_KITS, label: "Starter Kits" },
    { id: AppView.COLLECTIONS, label: "My Collections" },
  ];

  return (
    <header className={`
      w-full flex items-center justify-between z-50 shrink-0 font-sans max-w-[1920px] mx-auto transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
      sticky top-0 h-[80px]
      backdrop-blur-2xl border-b border-[var(--border-color)]
      ${isScrolled ? 'px-6 bg-[var(--bg-deep)]/80 shadow-2xl' : 'px-8 bg-[var(--bg-deep)]/40'}
    `}>
        {/* Content Layer */}
        <div className="relative z-10 flex items-center justify-between w-full h-full">
            {/* Logo Area */}
            <div className="flex items-center gap-6 animate-fade-in-up h-full">
                {isHome ? (
                    <div className="flex items-center gap-4 cursor-pointer group h-full select-none" onClick={() => onNavigate(AppView.HOME)}>
                        <div className="relative w-12 h-12 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                            <div className="absolute inset-0 bg-[var(--light-blue)] blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-500 animate-pulse-slow"></div>
                            <img 
                                src="https://i.postimg.cc/bvM1Nmpx/Gemini-Generated-Image-biyn9pbiyn9pbiyn-removebg-preview-(1).png" 
                                alt="Color Utility Logo" 
                                className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(231,0,63,0.4)]"
                            />
                        </div>
                        <span className="font-bold text-2xl tracking-tight text-[var(--text-main)] font-display hidden sm:block group-hover:text-[var(--light-blue)] transition-colors">Color Utility</span>
                    </div>
                ) : (
                    <button 
                      onClick={() => onNavigate(AppView.HOME)}
                      className="group flex items-center gap-3 pl-2 pr-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[var(--light-blue)]/30 backdrop-blur-md transition-all duration-300 cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-[var(--light-blue)] group-hover:border-[var(--light-blue)] group-hover:text-white transition-all duration-300 text-[var(--text-muted)] shadow-sm">
                          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform duration-300" />
                      </div>
                      <span className="text-sm font-bold text-[var(--text-main)] group-hover:text-white transition-colors pr-1">
                          {t("Back to Homepage", language)}
                      </span>
                    </button>
                )}
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                
                {/* Tools Menu Trigger */}
                <div className="relative z-50" ref={toolsMenuRef}>
                    <button 
                        onClick={() => setIsToolsMenuOpen(!isToolsMenuOpen)}
                        className={`h-11 px-6 rounded-full font-bold transition-all duration-300 flex items-center gap-2 border cursor-pointer select-none ${
                            isToolsMenuOpen 
                            ? 'bg-brand-glass-strong border-[var(--border-color)] text-[var(--text-main)] shadow-inner' 
                            : 'bg-transparent border-transparent hover:bg-white/5 hover:border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                        }`}
                    >
                         {t("Tools", language)} <ChevronDown size={16} className={`transition-transform duration-300 ${isToolsMenuOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isToolsMenuOpen && (
                        <div 
                            className="absolute top-0 right-full mr-4 w-[1000px] max-w-[calc(100vw-2rem)] rounded-3xl shadow-[0_50px_100px_-20px_rgba(0,0,0,0.7)] z-50 animate-fade-in-up border border-[var(--border-color)] overflow-hidden bg-[var(--bg-card)] ring-1 ring-white/5 overflow-y-auto max-h-[80vh] custom-scrollbar origin-top-right"
                        >
                            <div className="grid grid-cols-4 p-8 gap-4">
                                
                                {/* Column 1: Main Tools (Large) */}
                                <div className="flex flex-col gap-2">
                                    <div className="px-3 mb-2 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest opacity-60">Main Tools</div>
                                    {COL_1.map((item) => (
                                        <LargeToolItem key={item.id} id={item.id} label={item.label} onClick={() => handleNav(item.id)} />
                                    ))}
                                </div>

                                {/* Column 2: Core Utilities (Large) */}
                                <div className="flex flex-col gap-2">
                                    <div className="px-3 mb-2 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest opacity-60">Core Utilities</div>
                                    {COL_2.map((item) => (
                                        <LargeToolItem key={item.id} id={item.id} label={item.label} onClick={() => handleNav(item.id)} />
                                    ))}
                                </div>

                                {/* Column 3: Discover (Small) */}
                                <div className="flex flex-col gap-1 pl-4 border-l border-white/5">
                                    <div className="px-3 mb-3 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest text-[var(--light-blue)]">Discover</div>
                                    {COL_3.map((item, idx) => (
                                        <SmallToolLink key={item.key || `${item.id}-${idx}`} id={item.id} label={item.label} onClick={() => handleNav(item.id)} />
                                    ))}
                                </div>

                                {/* Column 4: Remaining (Small) */}
                                <div className="flex flex-col gap-1 pl-4 border-l border-white/5">
                                    <div className="px-3 mb-3 text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">More Resources</div>
                                    {COL_4.map((item, idx) => (
                                        <SmallToolLink key={`${item.id}-${idx}`} id={item.id} label={item.label} onClick={() => handleNav(item.id)} />
                                    ))}
                                </div>

                            </div>
                        </div>
                    )}
                </div>

                <div className="w-px h-8 bg-[var(--border-color)] mx-2"></div>

                <button 
                  onClick={onToggleTheme}
                  className="group w-11 h-11 rounded-full border border-[var(--border-color)] bg-transparent hover:bg-white/5 text-[var(--text-main)] transition-all dark-preserve flex items-center justify-center relative overflow-hidden cursor-pointer"
                  title={isDarkMode ? t("Switch to Light Mode", language) : t("Switch to Dark Mode", language)}
                >
                  <div className="absolute inset-0 bg-[var(--light-blue)]/20 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full"></div>
                  <div className="relative z-10 transition-transform duration-500 group-hover:rotate-180">
                      {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                  </div>
                </button>
            </div>

            <button 
                className="lg:hidden p-4 rounded-full bg-white/5 hover:bg-white/10 text-[var(--text-main)] hover:text-[var(--light-blue)] transition-colors border border-[var(--border-color)] dark-preserve active:scale-90 cursor-pointer"
                onClick={onToggleSidebar}
            >
                <Menu size={28} />
            </button>
        </div>
    </header>
  );
};