
import React, { useState, useEffect, useRef } from 'react';
import { Palette, Language } from '../types';
import { generatePaletteFromMood } from '../services/geminiService';
import { 
  Wand2, Loader2, Save, ArrowRight, Copy, Check, Sparkles, 
  RefreshCcw, Download, ChevronRight, Palette as PaletteIcon,
  Sliders, History, Trash2, X, Code, FileJson, FileType, Zap, Heart, Eye, MoreVertical, Maximize
} from 'lucide-react';
import { t } from '../utils/translations';
import { getContrastRatio, hexToRgb, generateRandomPalette, getColorName } from '../utils/colorUtils';

interface HeroSectionProps {
  mode: any;
  onPaletteGenerated: (palette: Palette) => void;
  onSavePalette?: (palette: Palette) => void;
  onGoToGallery?: () => void;
  language: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ 
    mode, 
    onPaletteGenerated, 
    onSavePalette, 
    onGoToGallery, 
    language 
}) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [activePalette, setActivePalette] = useState<Palette | null>(null);
    const [sessionHistory, setSessionHistory] = useState<Palette[]>([]);
    const [copiedColor, setCopiedColor] = useState<string | null>(null);
    const [showExport, setShowExport] = useState(false);
    const [isInputFocused, setIsInputFocused] = useState(false);
    
    // Auto-scroll to result on generation
    const resultRef = useRef<HTMLDivElement>(null);

    // Initial Random Palette
    useEffect(() => {
        if (!activePalette && sessionHistory.length === 0) {
            handleInstantGenerate();
        }
    }, []);

    // Spacebar Listener
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.code === 'Space' && !isInputFocused && !isLoading) {
                e.preventDefault(); // Prevent scroll
                handleInstantGenerate();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isInputFocused, isLoading]);

    const handleInstantGenerate = () => {
        const randomPalette = generateRandomPalette();
        const newPalette: Palette = {
            name: randomPalette.name,
            description: randomPalette.description,
            colors: randomPalette.colors,
            createdAt: Date.now(),
            id: Date.now().toString()
        };
        
        setActivePalette(newPalette);
        setSessionHistory(prev => [newPalette, ...prev]);
        onPaletteGenerated(newPalette);
    };

    const handleAIGenerate = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        try {
            const result = await generatePaletteFromMood(prompt);
            const newPalette: Palette = {
                name: result.paletteName,
                description: result.description,
                colors: result.colors,
                createdAt: Date.now(),
                id: Date.now().toString()
            };
            
            setActivePalette(newPalette);
            setSessionHistory(prev => [newPalette, ...prev]);
            onPaletteGenerated(newPalette);
            
            // Scroll to result after a brief delay for animation
            setTimeout(() => {
                resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
            
        } catch (error) {
            console.error("Generation failed", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = () => {
        if (activePalette && onSavePalette) {
            onSavePalette(activePalette);
        }
    };

    const copyColor = (color: string) => {
        navigator.clipboard.writeText(color);
        setCopiedColor(color);
        setTimeout(() => setCopiedColor(null), 1500);
    };

    const suggestions = [
        "Warm sunset vibes",
        "Deep forest mystery",
        "Cyberpunk neon red",
        "Corporate warm gray",
        "Retro 80s synthwave",
        "Minimalist coffee shop"
    ];

    const loadFromHistory = (palette: Palette) => {
        setActivePalette(palette);
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
            <div className="w-full max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
                
                {/* LEFT: Main Generator Area */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                    
                    {/* Hero Input Section */}
                    <div className="glass-card p-6 md:p-10 lg:p-16 relative overflow-hidden flex flex-col justify-center min-h-[400px] md:min-h-[450px]">
                        {/* Background Effects - Warmer Tones */}
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-gradient-to-b from-[var(--mid-blue)]/20 to-transparent blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/4"></div>
                        
                        <div className="relative z-10 max-w-4xl">
                            <div className="flex flex-wrap items-center gap-3 mb-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--light-blue)]/10 border border-[var(--light-blue)]/20 text-[var(--light-blue)] text-xs font-bold uppercase tracking-widest shadow-sm">
                                    <Sparkles size={12} /> AI 2.5 Powered
                                </div>
                                <div className="hidden md:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 text-xs font-bold uppercase tracking-widest shadow-sm animate-pulse-slow">
                                    <Zap size={12} /> Press Spacebar to Generate
                                </div>
                            </div>
                            
                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 font-display leading-[1.1] md:leading-[0.95] tracking-tight">
                                Lightning-fast color<br/>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--light-blue)] to-[var(--mid-blue)]">generation.</span>
                            </h1>
                            
                            <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-2xl mb-10">
                                Instantly generate beautiful palettes with the spacebar, or describe your vision to let Gemini AI architect a scientifically balanced scheme.
                            </p>

                            {/* Input Field */}
                            <div className="relative group max-w-3xl">
                                <div className={`absolute inset-0 bg-gradient-to-r from-[var(--light-blue)] to-[var(--mid-blue)] rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500 ${isLoading ? 'animate-pulse' : ''}`}></div>
                                <div className="relative bg-[#050505] border border-white/10 rounded-2xl p-2 flex flex-col sm:flex-row items-center shadow-2xl gap-2 sm:gap-0">
                                    <div className="pl-2 sm:pl-4 text-white/40 hidden sm:block">
                                        {isLoading ? <Loader2 size={24} className="animate-spin text-[var(--light-blue)]" /> : <Wand2 size={24} />}
                                    </div>
                                    <input 
                                        type="text" 
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleAIGenerate()}
                                        onFocus={() => setIsInputFocused(true)}
                                        onBlur={() => setIsInputFocused(false)}
                                        placeholder="Describe vision (e.g. 'Warm autumn evening')"
                                        className="w-full h-14 sm:h-16 bg-transparent text-white text-base md:text-lg px-4 focus:outline-none placeholder-white/30"
                                        disabled={isLoading}
                                    />
                                    <button 
                                        onClick={handleAIGenerate}
                                        disabled={isLoading || !prompt.trim()}
                                        className="w-full sm:w-auto h-12 sm:h-14 px-8 rounded-xl bg-white text-black font-bold text-base md:text-lg hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shrink-0"
                                    >
                                        {isLoading ? 'Generating...' : 'Generate'}
                                    </button>
                                </div>
                            </div>

                            {/* Suggestions */}
                            {!isLoading && (
                                <div className="mt-8 flex flex-wrap gap-2">
                                    <span className="text-xs font-bold text-white/30 uppercase tracking-widest mr-2 py-2 w-full sm:w-auto">Try:</span>
                                    {suggestions.slice(0, 4).map((s, i) => (
                                        <button 
                                            key={i}
                                            onClick={() => { setPrompt(s); handleAIGenerate(); }}
                                            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 text-xs md:text-sm text-white/60 hover:text-white transition-all"
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Palette Result Area - New Minimalist Design */}
                    {activePalette && (
                        <div ref={resultRef} className="animate-fade-in-up">
                            <div className="flex flex-col gap-6">
                                {/* The Strip */}
                                <div className="h-48 md:h-64 w-full flex rounded-[24px] md:rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-white/5 bg-[#0A0A0A]">
                                    {activePalette.colors.map((color, idx) => {
                                        const name = getColorName(color);
                                        return (
                                            <div 
                                                key={idx} 
                                                className="flex-1 relative group cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:flex-[2] flex flex-col justify-end p-4 md:p-6"
                                                style={{ backgroundColor: color }}
                                                onClick={() => copyColor(color)}
                                            >
                                                <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 flex flex-col gap-1">
                                                    <div className="flex flex-col mb-2">
                                                        <span className="block text-xl md:text-3xl font-bold font-display tracking-tight text-white mix-blend-difference">{color}</span>
                                                        <span className="block text-[10px] md:text-xs font-mono opacity-80 font-medium text-white mix-blend-difference truncate">{name}</span>
                                                    </div>
                                                    <div className="self-start p-2 rounded-full bg-black/10 backdrop-blur-md text-white shadow-sm">
                                                        {copiedColor === color ? <Check size={16} /> : <Copy size={16} />}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* The Interactive Footer Unit */}
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center px-2 md:px-4 pb-4 gap-6">
                                    <div className="flex flex-col">
                                        <h2 className="text-2xl md:text-3xl font-bold text-white font-display leading-tight">{activePalette.name}</h2>
                                        <p className="text-white/50 text-sm mt-1 max-w-xl">{activePalette.description || 'Generated by AI'}</p>
                                    </div>
                                    
                                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                                        <div className="flex items-center gap-1">
                                            <button className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-[var(--light-blue)] transition-colors border border-white/5">
                                                <Eye size={20} />
                                            </button>
                                            <button 
                                                onClick={() => setShowExport(!showExport)}
                                                className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors border border-white/5 relative"
                                            >
                                                <MoreVertical size={20} />
                                                {showExport && (
                                                    <div className="absolute bottom-full right-0 mb-2 w-48 bg-[#151515] border border-white/10 rounded-xl shadow-xl p-1 z-50 animate-in fade-in zoom-in-95 duration-200">
                                                        <div onClick={() => navigator.clipboard.writeText(JSON.stringify(activePalette.colors))} className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-lg text-sm text-white/80 hover:text-white cursor-pointer"><Copy size={14}/> Copy JSON</div>
                                                        <div onClick={() => navigator.clipboard.writeText(`:root {\n${activePalette.colors.map((c, i) => `  --color-${i+1}: ${c};`).join('\n')}\n}`)} className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-lg text-sm text-white/80 hover:text-white cursor-pointer"><Code size={14}/> Copy CSS</div>
                                                    </div>
                                                )}
                                            </button>
                                        </div>
                                        
                                        <button 
                                            onClick={handleSave}
                                            className="px-6 md:px-8 py-3.5 rounded-full bg-[var(--mid-blue)] hover:bg-[var(--mid-blue)]/80 text-white font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-[var(--mid-blue)]/20 active:scale-95 text-sm md:text-base"
                                        >
                                            <Heart size={18} /> Save Palette
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* RIGHT: History & Quick Tools */}
                <div className="lg:col-span-4 space-y-8">
                    
                    {/* Spacebar Tip Card */}
                    <div className="hidden lg:flex glass-card p-6 bg-gradient-to-br from-[var(--dark-blue)] to-[var(--mid-blue)]/10 border-[var(--light-blue)]/20 items-center justify-between group cursor-pointer hover:border-[var(--light-blue)]/40 transition-colors" onClick={handleInstantGenerate}>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold shadow-sm group-hover:bg-white/10 transition-colors">
                                Space
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-lg">Instant Generate</h3>
                                <p className="text-white/50 text-sm">Press Spacebar anytime</p>
                            </div>
                        </div>
                        <ChevronRight className="text-white/20 group-hover:text-white transition-colors" />
                    </div>

                    {/* Session History */}
                    <div className="glass-card p-6 h-[400px] md:h-[500px] flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <History size={18} className="text-[var(--light-blue)]" /> Session History
                            </h3>
                            <span className="text-xs text-white/40">{sessionHistory.length} generated</span>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-2">
                            {sessionHistory.length === 0 ? (
                                <div className="text-center text-white/30 py-10 text-sm">
                                    No palettes generated yet. <br/> Press Spacebar to start!
                                </div>
                            ) : (
                                sessionHistory.map((palette, i) => (
                                    <div 
                                        key={palette.id || i}
                                        onClick={() => loadFromHistory(palette)}
                                        className={`
                                            p-3 rounded-xl border cursor-pointer transition-all group
                                            ${activePalette?.id === palette.id 
                                                ? 'bg-white/10 border-[var(--light-blue)]' 
                                                : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-white/10'}
                                        `}
                                    >
                                        <div className="flex h-8 rounded-lg overflow-hidden mb-3 ring-1 ring-white/10">
                                            {palette.colors.map((c, idx) => (
                                                <div key={idx} className="flex-1 h-full" style={{background: c}}></div>
                                            ))}
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-bold text-white group-hover:text-[var(--light-blue)] transition-colors line-clamp-1">{palette.name}</span>
                                            <ArrowRight size={14} className="text-white/20 group-hover:text-white transition-colors" />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Pro Tip Card */}
                    <div className="glass-card p-6 bg-gradient-to-br from-[var(--mid-blue)]/20 to-[var(--dark-blue)] border-white/10 hidden md:block">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-[var(--mid-blue)] rounded-xl text-white">
                                <Sparkles size={20} fill="currentColor" />
                            </div>
                            <div>
                                <h4 className="font-bold text-white mb-1">AI Pro Tip</h4>
                                <p className="text-sm text-white/70 leading-relaxed">
                                    For AI results, try specifying emotions like "Warm sunset" or styles like "Bauhaus poster" in the search bar.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
