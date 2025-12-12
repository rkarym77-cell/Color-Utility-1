
import React, { useState, useEffect, useRef } from 'react';
import { AppView, Language } from '../types';
import { 
  ArrowRight, CheckCircle, Zap, Shield, TrendingUp, Sparkles, Copy, Check, Download, Heart, Layers, Contrast, Grid3X3, Bot, ImageIcon, Monitor, Palette, Globe, Award, Clock, FileJson, Hash, FileCode, Braces, Code, Layout, Wand2, Calendar, Type, MoreHorizontal, MousePointerClick, Eye, MoreVertical
} from 'lucide-react';
import { t } from '../utils/translations';
import { getContrastRatio, getDailyPalette } from '../utils/colorUtils';

interface HomeProps {
  onNavigate: (view: AppView) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onToggleSidebar: () => void;
}

// Helper component for scroll-triggered animations
const RevealOnScroll = ({ children, delay = 0 }: { children?: React.ReactNode, delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Only animate once
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// New Hero Visual Component: App Ecosystem Preview
const HeroGradientShowcase = () => {
  const appPages = [
    { name: "Generator", scale: ["#fae8ff", "#f0abfc", "#e879f9", "#d946ef", "#c026d3", "#a21caf"] },
    { name: "Visualizer", scale: ["#e0f2fe", "#bae6fd", "#7dd3fc", "#38bdf8", "#0ea5e9", "#0284c7"] },
    { name: "Picker", scale: ["#fff7ed", "#ffedd5", "#fed7aa", "#fdba74", "#fb923c", "#f97316"] },
    { name: "Gradient", scale: ["#ecfdf5", "#d1fae5", "#a7f3d0", "#6ee7b7", "#34d399", "#10b981"] },
    { name: "Contrast", scale: ["#fefce8", "#fef9c3", "#fef08a", "#fde047", "#facc15", "#eab308"] },
    { name: "Builder", scale: ["#f8fafc", "#f1f5f9", "#e2e8f0", "#cbd5e1", "#94a3b8", "#64748b"] },
    { name: "Gallery", scale: ["#ffe4e6", "#fecdd3", "#fda4af", "#fb7185", "#f43f5e", "#e11d48"] },
    { name: "Color Bot", scale: ["#f0fdf4", "#dcfce7", "#bbf7d0", "#86efac", "#22c55e", "#15803d"] },
    { name: "Fonts", scale: ["#faf5ff", "#f3e8ff", "#e9d5ff", "#d8b4fe", "#c084fc", "#9333ea"] },
    { name: "Harmony", scale: ["#eef2ff", "#c7d2fe", "#a5b4fc", "#818cf8", "#6366f1", "#4f46e5"] },
    { name: "Blend", scale: ["#fff1f2", "#ffe4e6", "#fecdd3", "#fda4af", "#fb7185", "#f43f5e"] },
    { name: "Collage", scale: ["#f0f9ff", "#e0f2fe", "#bae6fd", "#7dd3fc", "#38bdf8", "#0ea5e9"] },
    { name: "Converter", scale: ["#fdf4ff", "#fae8ff", "#f0abfc", "#e879f9", "#d946ef", "#c026d3"] },
    { name: "Colorizer", scale: ["#fffbeb", "#fef3c7", "#fde68a", "#fcd34d", "#fbbf24", "#f59e0b"] },
    { name: "Tailwind", scale: ["#f1f5f9", "#e2e8f0", "#cbd5e1", "#94a3b8", "#64748b", "#475569"] },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[70%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-gradient-to-tr from-[var(--light-blue)]/20 to-purple-500/20 blur-[100px] rounded-full pointer-events-none animate-pulse-slow"></div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 md:gap-4 transform rotate-6 hover:rotate-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] scale-[0.65] md:scale-75 lg:scale-[0.65]">
            {appPages.map((p, i) => (
                <div 
                    key={i} 
                    className={`
                        glass-card w-20 h-28 md:w-28 md:h-40 p-2 flex flex-col gap-2 rounded-xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] border border-white/10
                        bg-black/40 backdrop-blur-xl group cursor-default hover:scale-105 transition-transform duration-300
                        ${i % 2 === 0 ? 'animate-float' : 'animate-float-delayed'}
                        ${i > 8 ? 'hidden sm:flex' : 'flex'} 
                    `}
                    style={{ animationDelay: `${i * 0.1}s` }}
                >
                    {/* Scale Area */}
                    <div className="flex-1 w-full rounded-lg overflow-hidden flex flex-col shadow-inner ring-1 ring-white/5">
                        {p.scale.map((color, idx) => (
                            <div key={idx} className="flex-1 w-full transition-colors hover:brightness-110" style={{ backgroundColor: color }}></div>
                        ))}
                    </div>
                    
                    {/* Info Area */}
                    <div className="flex flex-col items-center justify-center py-1">
                        <span className="text-[8px] md:text-[10px] font-bold text-white/80 tracking-wide uppercase truncate w-full text-center">{p.name}</span>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

// Updated Palette of the Day Feature
const DailyPaletteFeature = () => {
    const [paletteData, setPaletteData] = useState(getDailyPalette());
    const [timeLeft, setTimeLeft] = useState('');
    const [copied, setCopied] = useState<string | null>(null);
    const [showExportMenu, setShowExportMenu] = useState(false);
    const exportMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);
            tomorrow.setHours(0, 0, 0, 0);
            
            const diff = tomorrow.getTime() - now.getTime();
            const h = Math.floor(diff / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);
            setTimeLeft(`${h}h ${m}m ${s}s`);
        }, 1000);

        const handleClickOutside = (event: MouseEvent) => {
            if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
                setShowExportMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            clearInterval(timer);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleCopy = (text: string, type: string) => {
        navigator.clipboard.writeText(text);
        setCopied(type);
        setTimeout(() => setCopied(null), 2000);
        setShowExportMenu(false);
    };

    return (
        <div className="w-full h-full min-h-[400px] md:min-h-[500px] relative rounded-[24px] md:rounded-[32px] overflow-hidden bg-[#0A0A0A] border border-white/10 shadow-2xl flex flex-col group isolate">
            {/* Sophisticated Background */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay pointer-events-none"></div>
            <div 
                className="absolute top-0 right-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] opacity-10 blur-[100px] md:blur-[120px] rounded-full pointer-events-none transition-colors duration-1000"
                style={{ background: paletteData.colors[0] }}
            ></div>

            {/* Content Container */}
            <div className="relative z-10 p-6 md:p-10 flex flex-col h-full justify-between">
                
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-[var(--light-blue)] mb-3 md:mb-4 shadow-sm backdrop-blur-md">
                            <Calendar size={12} /> {paletteData.date}
                        </div>
                        <h3 className="text-2xl md:text-4xl font-bold text-white font-display tracking-tight leading-none mb-1">
                            Palette of the Day
                        </h3>
                        <p className="text-white/40 text-sm">Curated daily for instant inspiration.</p>
                    </div>
                    
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                         <div className="text-right hidden md:block">
                             <div className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-0.5">Refreshes In</div>
                             <div className="text-base font-mono font-medium text-[var(--light-blue)] flex items-center justify-end gap-2">
                                <Clock size={14} /> {timeLeft}
                             </div>
                         </div>
                         
                         {/* Action Menu */}
                         <div className="relative" ref={exportMenuRef}>
                            <button 
                                onClick={() => setShowExportMenu(!showExportMenu)}
                                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white flex items-center justify-center transition-all backdrop-blur-md"
                            >
                                <MoreHorizontal size={20} />
                            </button>
                            
                            {showExportMenu && (
                                <div className="absolute top-full right-0 mt-2 w-48 bg-[#151515] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-200">
                                     <button onClick={() => handleCopy(JSON.stringify(paletteData.colors), 'Array')} className="w-full text-left px-4 py-2.5 text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5">Copy Array</button>
                                     <button onClick={() => handleCopy(JSON.stringify(paletteData, null, 2), 'JSON')} className="w-full text-left px-4 py-2.5 text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5">Copy JSON Object</button>
                                     <button onClick={() => handleCopy(`:root {\n${paletteData.colors.map((c, i) => `  --color-${i+1}: ${c};`).join('\n')}\n}`, 'CSS')} className="w-full text-left px-4 py-2.5 text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors">Copy CSS Variables</button>
                                </div>
                            )}
                         </div>
                    </div>
                </div>

                {/* Interactive Color Swatches */}
                <div className="flex-1 flex flex-col sm:flex-row gap-2 md:gap-4 mt-6 md:mt-12 min-h-[200px]">
                    {paletteData.colors.map((c, i) => (
                        <div 
                            key={i} 
                            className="flex-1 rounded-xl md:rounded-2xl relative group/swatch cursor-pointer transition-all duration-500 ease-out hover:flex-[2.5] shadow-lg hover:shadow-2xl ring-1 ring-white/5 overflow-hidden min-h-[60px] sm:min-h-0"
                            style={{ background: c }}
                            onClick={() => handleCopy(c, c)}
                        >
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/swatch:opacity-100 transition-opacity duration-300"></div>
                            
                            {/* Content appearing on hover */}
                            <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover/swatch:opacity-100 transition-all duration-300 transform translate-y-4 group-hover/swatch:translate-y-0 flex flex-row sm:flex-col items-center justify-between sm:justify-end">
                                <div className="mb-0 sm:mb-2 p-2 rounded-full bg-white/20 backdrop-blur-md text-white shadow-sm scale-90 group-hover/swatch:scale-100 transition-transform">
                                    <Copy size={16} />
                                </div>
                                <span className="text-white font-mono font-bold text-sm tracking-wide drop-shadow-md">{c}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Copied Toast (Inline) */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-all duration-300 z-50 ${copied ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                <div className="bg-black/80 backdrop-blur-xl border border-white/10 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3">
                    <Check size={16} className="text-green-400" />
                    <div className="text-sm font-medium">Copied <span className="font-mono text-white/60">{copied}</span></div>
                </div>
            </div>
        </div>
    );
}

export const Home: React.FC<HomeProps> = ({ onNavigate, isDarkMode, onToggleTheme, language, onLanguageChange, onToggleSidebar }) => {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const trendingPalettes = [
      { name: "Neon Cyber", colors: ["#2d4059", "#ea5455", "#f07b3f", "#ffd460", "#ffe7aa"], likes: "2.4k" },
      { name: "Oceanic Depth", colors: ["#1a1a2e", "#16213e", "#0f3460", "#e94560", "#f1f1f1"], likes: "1.8k" },
      { name: "Naturalist", colors: ["#2c3e50", "#34495e", "#2ecc71", "#27ae60", "#ecf0f1"], likes: "3.1k" },
      { name: "Berry Sweet", colors: ["#8e44ad", "#9b59b6", "#2980b9", "#3498db", "#ecf0f1"], likes: "950" }
  ];

  const features = [
    {
        id: AppView.GENERATOR,
        title: "AI Palette Generator",
        desc: "Harness Gemini 2.5 to generate context-aware, accessible, and stunning color schemes instantly.",
        icon: Wand2,
        gridClass: "md:col-span-2 md:row-span-2",
        bg: "from-indigo-500/20 via-purple-500/20 to-pink-500/20",
        iconColor: "text-indigo-400"
    },
    {
        id: AppView.VISUALIZER,
        title: "Visualizer",
        desc: "Test UI instantly.",
        icon: Layout,
        gridClass: "md:col-span-1 md:row-span-1",
        bg: "from-emerald-500/20 to-teal-500/20",
        iconColor: "text-emerald-400"
    },
    {
        id: AppView.GRADIENT,
        title: "Gradient",
        desc: "Complex fades.",
        icon: Layers,
        gridClass: "md:col-span-1 md:row-span-1",
        bg: "from-pink-500/20 to-rose-500/20",
        iconColor: "text-pink-400"
    },
    {
        id: AppView.GALLERY,
        title: "Gallery",
        desc: "Get inspired by millions.",
        icon: Globe,
        gridClass: "md:col-span-1 md:row-span-2",
        bg: "from-amber-500/20 to-orange-500/20",
        iconColor: "text-amber-400"
    },
    {
        id: AppView.CONTRAST_CHECKER,
        title: "Contrast",
        desc: "WCAG safe.",
        icon: Shield,
        gridClass: "md:col-span-1 md:row-span-1",
        bg: "from-slate-500/20 to-gray-500/20",
        iconColor: "text-slate-400"
    },
    {
        id: AppView.PALETTE_BUILDER,
        title: "Builder",
        desc: "Manual control.",
        icon: Palette,
        gridClass: "md:col-span-1 md:row-span-1",
        bg: "from-indigo-500/20 to-violet-500/20",
        iconColor: "text-indigo-400"
    },
    {
        id: AppView.IMAGE_EXTRACTOR,
        title: "Picker",
        desc: "From image.",
        icon: ImageIcon,
        gridClass: "md:col-span-1 md:row-span-1",
        bg: "from-blue-500/20 to-cyan-500/20",
        iconColor: "text-blue-400"
    },
    {
        id: AppView.COLOR_BOT,
        title: "Color Bot AI",
        desc: "Your intelligent design assistant.",
        icon: Bot,
        gridClass: "md:col-span-2 md:row-span-1",
        bg: "from-green-500/20 to-emerald-500/20",
        iconColor: "text-green-400"
    },
    {
        id: AppView.FONTS,
        title: "Fonts",
        desc: "Typography.",
        icon: Type,
        gridClass: "md:col-span-1 md:row-span-1",
        bg: "from-fuchsia-500/20 to-pink-500/20",
        iconColor: "text-fuchsia-400"
    },
    {
        id: AppView.HARMONY,
        title: "Harmony",
        desc: "Color theory.",
        icon: Zap,
        gridClass: "md:col-span-1 md:row-span-1",
        bg: "from-yellow-500/20 to-amber-500/20",
        iconColor: "text-yellow-400"
    }
  ];

  return (
    <div className="w-full flex flex-col font-sans">
      
      {/* 1. HERO SECTION */}
      <section className="w-full px-6 md:px-12 pt-0 pb-20 relative z-10 flex flex-col justify-start overflow-hidden">
          <div className="max-w-[1800px] mx-auto w-full relative grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 md:gap-12 items-center">
            
            {/* Left: Headline & CTA */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 md:space-y-10 relative z-20">
                {/* Badge */}
                <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md animate-fade-in-up dark-preserve cursor-default hover:bg-white/10 transition-colors shadow-lg">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--light-blue)] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--light-blue)] shadow-[0_0_12px_var(--light-blue)]"></span>
                    </span>
                    <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-[var(--text-main)]/90">Rapid Color Scheme Creator!</span>
                </div>
                
                {/* Headline */}
                <div className="animate-fade-in-up space-y-2" style={{animationDelay: '0.1s'}}>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1] md:leading-[0.95] tracking-tight font-display text-[var(--text-main)] select-none relative z-20">
                      The Color <br/>
                      <span className="relative inline-block mt-2">
                          <span className="absolute inset-0 bg-gradient-to-r from-[var(--light-blue)] to-purple-600 rounded-lg skew-y-[-2deg] transform opacity-90 shadow-2xl"></span>
                          <span className="relative z-10 px-4 text-white">Platform.</span>
                      </span>
                    </h1>
                </div>
                
                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 animate-fade-in-up w-full sm:w-auto pt-4" style={{animationDelay: '0.3s'}}>
                    <button 
                        onClick={() => onNavigate(AppView.PALETTE_BUILDER)}
                        className="w-full sm:w-auto h-12 md:h-14 px-8 md:px-10 cta-button text-sm md:text-base font-bold flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(231,0,63,0.3)] hover:shadow-[0_20px_40px_rgba(231,0,63,0.4)] transition-shadow"
                    >
                        Start Creating <ArrowRight size={18} />
                    </button>
                    
                    <button 
                        onClick={() => onNavigate(AppView.GALLERY)}
                        className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 btn-glass text-sm md:text-base flex items-center justify-center gap-2 hover:border-[var(--light-blue)]/30 transition-colors"
                    >
                        Explore Gallery
                    </button>
                </div>

                <div className="pt-4 md:pt-8 flex flex-col sm:flex-row items-center gap-4 sm:gap-8 animate-fade-in-up opacity-60 grayscale hover:grayscale-0 transition-all duration-500 text-[var(--text-muted)] text-sm md:text-base" style={{animationDelay: '0.4s'}}>
                    <div className="flex items-center gap-2"><Globe size={16}/> Used by 10k+ Agencies</div>
                    <div className="hidden sm:block h-4 w-px bg-[var(--text-muted)]/20"></div>
                    <div className="flex items-center gap-2"><Award size={16}/> #1 Product of the Day</div>
                </div>
            </div>

            {/* Separator Line (Only LG+) */}
            <div className="hidden lg:flex flex-col items-center justify-center h-[360px] w-px bg-gradient-to-b from-transparent via-[var(--border-color)] to-transparent relative">
               <div className="absolute top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[var(--text-muted)]/20 to-transparent"></div>
               <div className="absolute top-[20%] bottom-[20%] w-[1px] bg-gradient-to-b from-transparent via-[var(--light-blue)] to-transparent shadow-[0_0_8px_rgba(231,0,63,0.5)]"></div>
            </div>

            {/* Right: Abstract Hero Visual */}
            <div className="relative h-[300px] sm:h-[400px] lg:h-[600px] w-full flex items-center justify-center perspective-[2000px] lg:order-2 order-1 mt-8 lg:mt-0">
                <HeroGradientShowcase />
            </div>
          </div>
      </section>

      {/* 2. DAILY PALETTE & PROJECT INFO SECTION */}
      <section className="w-full px-6 md:px-12 py-12 relative z-20 -mt-12 md:-mt-24">
           <div className="max-w-[1800px] mx-auto">
               <RevealOnScroll>
                   <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-stretch">
                        
                        {/* Project Description Banner */}
                        <div className="relative rounded-[24px] md:rounded-[32px] overflow-hidden bg-[#0A0A0A] border border-white/10 shadow-2xl flex flex-col md:flex-row p-8 md:p-12 gap-8 md:gap-10 items-center group isolate">
                            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--light-blue)]/5 blur-[120px] rounded-full pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                            
                            <div className="flex-1 relative z-10 text-center md:text-left">
                                <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-4 md:mb-6">
                                    <h2 className="text-3xl md:text-5xl font-bold text-white font-display tracking-tight leading-[1.1]">
                                        Color Utility <span className="text-[var(--light-blue)]">Suite</span>
                                    </h2>
                                </div>
                                
                                <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-light mb-6 md:mb-8 text-justify md:text-left">
                                    Color Utility is the definitive, lightning-fast color palette generator engineered for designers, creators, and professionals striving for visual harmony. This ultra-intuitive tool allows users to instantly generate beautiful, coordinated palettes simply by pressing the spacebar, or to explore an extensive library containing millions of popular community-generated schemes. Beyond generation, Color Utility functions as a comprehensive toolkit, providing features to extract colors from images, check accessibility compliance, and preview color combinations on real design mockups.
                                </p>
                                
                                <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                                        <CheckCircle size={16} className="text-green-400" />
                                        <span className="text-xs font-bold text-white/80">AI Generation</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                                        <CheckCircle size={16} className="text-blue-400" />
                                        <span className="text-xs font-bold text-white/80">Accessibility First</span>
                                    </div>
                                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                                        <CheckCircle size={16} className="text-purple-400" />
                                        <span className="text-xs font-bold text-white/80">Pro Export</span>
                                    </div>
                                </div>
                            </div>

                            {/* Logo Container */}
                            <div className="shrink-0 relative group/logo mt-4 md:mt-0">
                                <div className="absolute inset-0 bg-gradient-to-br from-[var(--light-blue)] to-purple-600 blur-3xl opacity-20 rounded-full scale-150 group-hover/logo:scale-125 transition-transform duration-700"></div>
                                <img 
                                    src="https://i.postimg.cc/bvM1Nmpx/Gemini-Generated-Image-biyn9pbiyn9pbiyn-removebg-preview-(1).png" 
                                    alt="Color Utility Logo" 
                                    className="relative w-24 h-24 md:w-48 md:h-48 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)] transform group-hover/logo:scale-105 group-hover/logo:-rotate-2 transition-all duration-500 ease-out"
                                />
                            </div>
                        </div>

                        {/* Palette of the Day */}
                        <DailyPaletteFeature />
                   </div>
               </RevealOnScroll>
           </div>
      </section>

      {/* 3. COMPLETE ECOSYSTEM */}
      <section className="w-full py-16 md:py-24 px-6 md:px-12 relative z-10 bg-transparent">
          <div className="max-w-[1600px] mx-auto">
              <RevealOnScroll>
                  <div className="flex flex-col items-center text-center mb-12 md:mb-16">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6 shadow-sm">
                         <Layers size={12} className="text-[var(--light-blue)]" />
                         <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Professional Suite</span>
                      </div>
                      <h2 className="text-3xl md:text-6xl font-bold text-[var(--text-main)] mb-6 font-display leading-tight tracking-tight">
                          Our tools, the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--light-blue)] to-purple-500">preferred choice of millions</span>
                      </h2>
                      <p className="text-base md:text-xl text-[var(--text-muted)] max-w-3xl font-light leading-relaxed">
                          From initial inspiration to final production. A comprehensive suite designed for the modern creative workflow.
                      </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 lg:gap-6 auto-rows-[minmax(180px,auto)]">
                      {features.map((feature, idx) => (
                          <div 
                              key={idx}
                              onClick={() => onNavigate(feature.id)}
                              className={`
                                  group relative glass-card p-6 md:p-8 flex flex-col justify-between overflow-hidden cursor-pointer 
                                  transition-all duration-500 hover:-translate-y-2 hover:scale-[1.01]
                                  bg-black/40 backdrop-blur-xl border-white/5 hover:border-white/10 hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)]
                                  ${feature.gridClass}
                              `}
                          >
                              {/* Animated Background */}
                              <div className={`absolute inset-0 bg-gradient-to-br ${feature.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>

                              {/* Custom Visual for Generator Card */}
                              {feature.id === AppView.GENERATOR && (
                                <div className="absolute right-0 top-0 w-full h-full overflow-hidden pointer-events-none hidden md:block">
                                     <div className="absolute -right-20 -top-20 w-[400px] h-[400px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                     
                                     {/* Floating UI Cards */}
                                     <div className="absolute top-12 right-8 w-40 h-48 bg-black/40 backdrop-blur-xl rounded-xl border border-white/10 rotate-6 group-hover:rotate-12 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] shadow-2xl translate-x-12 group-hover:translate-x-0 opacity-50 group-hover:opacity-100">
                                         <div className="h-24 m-3 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 relative overflow-hidden">
                                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30"></div>
                                         </div>
                                         <div className="px-3 space-y-2">
                                             <div className="h-2 w-20 bg-white/20 rounded-full"></div>
                                             <div className="h-2 w-12 bg-white/10 rounded-full"></div>
                                         </div>
                                     </div>
                                </div>
                              )}

                              {/* Top Row: Icon + Arrow */}
                              <div className="relative z-10 flex justify-between items-start mb-6">
                                  <div className={`
                                      w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white/5 flex items-center justify-center 
                                      group-hover:scale-110 transition-transform duration-300 border border-white/10 
                                      shadow-lg backdrop-blur-sm ${feature.iconColor}
                                  `}>
                                      <feature.icon size={20} className="md:w-6 md:h-6" />
                                  </div>
                                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[var(--text-main)] opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0 border border-white/5">
                                      <ArrowRight size={14} />
                                  </div>
                              </div>
                              
                              {/* Bottom Row: Text */}
                              <div className="relative z-10 mt-auto">
                                  <h3 className="text-xl md:text-2xl font-bold text-[var(--text-main)] mb-2 font-display tracking-tight group-hover:text-white transition-colors">{feature.title}</h3>
                                  <p className="text-[var(--text-muted)] text-xs md:text-sm font-medium leading-relaxed opacity-60 group-hover:opacity-90 transition-opacity">
                                      {feature.desc}
                                  </p>
                              </div>
                          </div>
                      ))}
                  </div>
              </RevealOnScroll>
          </div>
      </section>

      {/* 4. TRENDING PALETTES - Updated to Minimalist Design */}
      <section className="w-full py-16 md:py-32 px-6 md:px-12 relative z-10 border-t border-[var(--border-color)]">
          <div className="max-w-[1800px] mx-auto">
              <RevealOnScroll>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
                      <div>
                        <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-main)] flex items-center gap-4 mb-4 font-display">
                            <TrendingUp className="text-[var(--light-blue)] md:w-12 md:h-12" size={32} /> Global Trends
                        </h2>
                        <p className="text-[var(--text-muted)] text-base md:text-xl">Curated daily by our community of 10M+ designers.</p>
                      </div>
                      <button onClick={() => onNavigate(AppView.GALLERY)} className="px-6 md:px-8 py-3 md:py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--text-main)] text-sm md:text-base font-bold transition-all hover:scale-105 active:scale-95 flex items-center gap-2 btn-glass cursor-pointer">
                        View All Collections <ArrowRight size={18} />
                      </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                      {trendingPalettes.map((palette, idx) => (
                          <div key={idx} className="group flex flex-col gap-4">
                              {/* Strip */}
                              <div 
                                className="h-32 md:h-40 w-full flex rounded-[24px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 ring-1 ring-white/5 cursor-pointer transform hover:-translate-y-1 bg-[#0A0A0A]"
                                onClick={() => onNavigate(AppView.GALLERY)}
                              >
                                  {palette.colors.map((c, i) => (
                                      <div 
                                          key={i} 
                                          className="flex-1 h-full transition-all duration-300 hover:flex-[1.5]"
                                          style={{background: c}}
                                          onClick={(e) => { e.stopPropagation(); copyToClipboard(c); }}
                                          title={c}
                                      ></div>
                                  ))}
                              </div>
                              
                              {/* Footer */}
                              <div className="flex items-center justify-between px-2">
                                  <div className="flex flex-col">
                                      <h3 className="text-lg font-bold text-[var(--text-main)] leading-tight group-hover:text-[var(--light-blue)] transition-colors cursor-pointer" onClick={() => onNavigate(AppView.GALLERY)}>{palette.name}</h3>
                                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-muted)] w-fit mt-1">
                                          <Heart size={14} className="text-pink-500 fill-pink-500" /> 
                                          <span>{palette.likes}</span>
                                      </div>
                                  </div>
                                  <button onClick={() => onNavigate(AppView.GALLERY)} className="w-8 h-8 rounded-full bg-transparent hover:bg-white/5 flex items-center justify-center text-[var(--text-muted)] hover:text-white transition-colors">
                                      <Eye size={18} />
                                  </button>
                              </div>
                          </div>
                      ))}
                  </div>
              </RevealOnScroll>
          </div>
      </section>
    </div>
  );
};
