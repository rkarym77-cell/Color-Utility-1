
import React, { useState } from 'react';
import { AppView, Language } from '../types';
import { Search, Sun, Moon, X, ChevronRight, Home, Settings, Circle } from 'lucide-react';
import { t } from '../utils/translations';
import { TOOLS } from '../utils/navigation';

// Tool Colors Mapping (replicated for Sidebar usage to match Header style)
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

interface SidebarProps {
  activeView: AppView;
  onViewChange: (view: AppView) => void;
  isOpen: boolean;
  onToggle: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, isOpen, onToggle, isDarkMode, onToggleTheme, language }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigation = (view: AppView) => {
    onViewChange(view);
    if (window.innerWidth < 1024) { // Close on mobile/tablet
      onToggle();
    }
  };

  // Helper to resolve icon
  const getIcon = (id: AppView) => {
    if (id === AppView.HOME) return Home;
    if (id === AppView.SETTINGS) return Settings;
    const tool = TOOLS.find(t => t.id === id);
    return tool ? tool.icon : Circle; // Fallback icon
  };

  const getToolDescription = (id: AppView) => {
      const tool = TOOLS.find(t => t.id === id);
      return tool ? tool.description : '';
  };

  // Requested Mobile Structure with Formatting
  const sections = [
    {
      title: "Main Tools",
      format: "large",
      items: [
        { id: AppView.GENERATOR, label: "Palette Generator AI" },
        { id: AppView.PALETTE_BUILDER, label: "Palette Builder" },
        { id: AppView.IMAGE_EXTRACTOR, label: "Image Picker" },
        { id: AppView.VISUALIZER, label: "UI Visualizer" },
        { id: AppView.TAILWIND, label: "Tailwind Colors" },
      ]
    },
    {
      title: "Core Utilities",
      format: "large",
      items: [
        { id: AppView.GALLERY, label: "Explore Palettes" },
        { id: AppView.CONTRAST_CHECKER, label: "Contrast Checker" },
        { id: AppView.CONVERTER, label: "Color Picker" },
        { id: AppView.COLOR_BOT, label: "Color Bot" },
      ]
    },
    {
      title: "Discover",
      format: "small",
      items: [
        { id: AppView.LIST_COLORS, label: "List of Colors" },
        { id: AppView.LIST_GRADIENTS, label: "List of Gradients" },
        { id: AppView.GRADIENT, label: "Gradient Maker" },
        { id: AppView.BLEND, label: "Gradient Palette" },
        { id: AppView.IMAGE_CONVERTER, label: "Image Converter" },
        { id: AppView.SVG_RECOLOR, label: "SVG Recolor" },
        { id: AppView.COLLAGE, label: "Collage Maker" },
        { id: AppView.FONTS, label: "Free Fonts" },
        { id: AppView.FONTS, label: "Font Generator", uniqueKey: "font-gen" },
      ]
    },
    {
      title: "All Remaining Pages",
      format: "small",
      items: [
        { id: AppView.HOME, label: "Home" },
        { id: AppView.HARMONY, label: "Harmony Engine" },
        { id: AppView.BACKGROUND, label: "Background Maker" },
        { id: AppView.COLORIZER, label: "Image Colorizer" },
        { id: AppView.STARTER_KITS, label: "Starter Kits" },
        { id: AppView.COLLECTIONS, label: "My Collections" },
        { id: AppView.SETTINGS, label: "Settings" },
      ]
    }
  ];

  // Filter sections based on search
  const filteredSections = searchQuery 
    ? sections.map(group => ({
        ...group,
        items: group.items.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
      })).filter(group => group.items.length > 0)
    : sections;

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-md z-[100] transition-opacity duration-500 lg:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onToggle}
      />

      <aside className={`
        fixed inset-y-0 left-0 z-[101] w-[320px] 
        backdrop-blur-3xl
        transform transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]
        ${isOpen ? 'translate-x-0' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full')} 
        ${language === 'ar' ? 'right-0 left-auto border-r-0 border-l' : ''}
        flex flex-col h-full
        bg-[var(--bg-card)] border-r border-[var(--border-color)] shadow-2xl
      `}>
        
        {/* Header */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3 cursor-pointer group select-none" onClick={() => handleNavigation(AppView.HOME)}>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--light-blue)] to-[#B00030] flex items-center justify-center text-white font-bold shadow-[0_0_20px_rgba(231,0,63,0.3)] group-hover:scale-105 transition-transform duration-300 ring-1 ring-white/10">C</div>
                <div className="flex flex-col justify-center">
                    <span className="font-bold text-lg font-display tracking-tight text-[var(--text-main)] group-hover:text-[var(--light-blue)] transition-colors leading-none">Color Utility</span>
                </div>
            </div>
            <button onClick={onToggle} className="lg:hidden p-2 rounded-full transition-colors hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer">
                <X size={20} />
            </button>
          </div>

          <div className="relative mb-2 group hidden lg:block">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors text-[var(--text-muted)] group-focus-within:text-[var(--light-blue)]" size={16} />
              <input 
                type="text" 
                placeholder={t("Search", language) + "..."} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] placeholder-[var(--text-muted)] focus:border-[var(--light-blue)] focus:bg-brand-glass focus:shadow-[0_0_0_2px_rgba(231,0,63,0.1)]"
              />
          </div>
        </div>

        {/* Navigation Content */}
        <nav className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar space-y-8 pb-8">
          {filteredSections.map((group, idx) => (
            <div key={idx} className="relative">
              <div className="px-3 text-[10px] font-bold uppercase tracking-widest mb-3 text-[var(--text-muted)]/60 font-display flex items-center gap-2 sticky top-0 bg-[var(--bg-card)]/95 backdrop-blur-sm py-2 z-10">
                 {group.title} <div className="h-px bg-white/5 flex-1 rounded-full"></div>
              </div>
              <div className={`space-y-1 ${group.format === 'large' ? 'space-y-2' : ''}`}>
                {group.items.map((item: any) => {
                  const isActive = activeView === item.id;
                  const key = item.uniqueKey || item.id;
                  
                  if (group.format === 'large') {
                      const description = getToolDescription(item.id);
                      const color = TOOL_COLORS[item.id] || 'var(--text-main)';
                      return (
                        <button
                          key={key}
                          onClick={() => handleNavigation(item.id)}
                          className={`
                            w-full flex flex-col items-start px-4 py-3 rounded-xl transition-all duration-300 group relative cursor-pointer border border-transparent
                            ${isActive 
                              ? 'bg-white/5 border-white/5' 
                              : 'hover:bg-white/5 hover:border-white/5'}
                          `}
                        >
                           <span className="font-bold text-[15px] transition-colors flex items-center gap-2" style={{ color: isActive ? 'white' : color }}>
                               {item.label}
                           </span>
                           <span className="text-[11px] text-[var(--text-muted)] font-medium mt-0.5 line-clamp-1 text-left opacity-70 group-hover:opacity-100 transition-opacity">
                               {description || 'Color tool'}
                           </span>
                        </button>
                      );
                  } else {
                      const Icon = getIcon(item.id);
                      return (
                        <button
                          key={key}
                          onClick={() => handleNavigation(item.id)}
                          className={`
                            w-full flex items-center gap-3 px-3.5 py-3 rounded-xl font-medium text-sm transition-all duration-300 group relative cursor-pointer
                            ${isActive 
                              ? 'bg-[var(--light-blue)]/10 text-[var(--text-main)]' 
                              : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-white/5'}
                          `}
                        >
                          {isActive && (
                              <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 bg-[var(--light-blue)] rounded-r-full shadow-[0_0_12px_var(--light-blue)]"></div>
                          )}
                          
                          <div className={`
                             relative z-10 p-1 rounded-lg transition-colors duration-300
                             ${isActive ? 'text-[var(--light-blue)]' : 'text-[var(--text-muted)] group-hover:text-[var(--text-main)]'}
                          `}>
                             <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                          </div>
                          
                          <span className="truncate flex-1 text-left tracking-wide z-10">{item.label}</span>
                          
                          {isActive && <ChevronRight size={14} className="text-[var(--light-blue)] animate-in fade-in slide-in-from-left-1 duration-300" />}
                        </button>
                      );
                  }
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer / Settings */}
        <div className="p-4 border-t border-[var(--border-color)] bg-[var(--bg-deep)]/50 backdrop-blur-md">
             <div className="flex bg-[var(--bg-input)] p-1 rounded-lg border border-[var(--border-color)]">
                 <button
                    onClick={() => isDarkMode && onToggleTheme()}
                    className={`
                        flex-1 py-2 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2
                        ${!isDarkMode ? 'bg-white text-black shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}
                    `}
                 >
                     <Sun size={14} />
                     Light
                 </button>
                 <button
                    onClick={() => !isDarkMode && onToggleTheme()}
                    className={`
                        flex-1 py-2 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2
                        ${isDarkMode ? 'bg-[#333] text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}
                    `}
                 >
                     <Moon size={14} />
                     Dark
                 </button>
             </div>
        </div>
      </aside>
    </>
  );
};
