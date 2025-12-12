import React, { useState, useEffect } from 'react';
import { generateHarmonies, hexToRgb, rgbToHsl, hslToRgb, rgbToHex } from '../utils/colorUtils';
import { Copy, Check, Palette, RefreshCcw, Layers } from 'lucide-react';

export const HarmonyEngine: React.FC = () => {
  const [baseColor, setBaseColor] = useState('#4F46E5');
  const [copied, setCopied] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<string>('all');

  // Ensure valid hex for harmony generation
  const harmonies = generateHarmonies(baseColor) || {
    complementary: [], analogous: [], triadic: [], tetradic: [], splitComplementary: [], monochromatic: []
  };

  const copyToClipboard = (color: string) => {
    navigator.clipboard.writeText(color);
    setCopied(color);
    setTimeout(() => setCopied(null), 1500);
  };

  const randomizeColor = () => {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setBaseColor(randomColor.toUpperCase());
  };

  const HarmonyCard = ({ title, colors, description }: { title: string, colors: string[], description: string }) => (
    <div className="glass-card p-6 flex flex-col group hover:border-[var(--mid-blue)]/30 transition-all h-full animate-fade-in-up">
        <div className="flex justify-between items-start mb-4">
            <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--light-blue)] shadow-[0_0_10px_var(--light-blue)]"></span>
                    {title}
                </h3>
                <p className="text-xs text-white/40 mt-1">{description}</p>
            </div>
            <button 
                onClick={() => copyToClipboard(JSON.stringify(colors))}
                className="text-xs text-white/40 hover:text-white transition-colors"
            >
                Copy JSON
            </button>
        </div>
        
        {/* Visual Swatch */}
        <div className="flex h-32 rounded-xl overflow-hidden shadow-2xl mb-6 ring-1 ring-white/10 relative">
            {colors.map((c, i) => (
                <div 
                    key={i} 
                    className="flex-1 transition-all duration-300 hover:flex-[2] relative group/swatch cursor-pointer flex flex-col justify-end p-2" 
                    style={{ background: c }} 
                    onClick={() => copyToClipboard(c)}
                >
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/swatch:opacity-100 transition-opacity bg-black/10 backdrop-blur-[1px]">
                         {copied === c ? <Check size={24} className="text-white drop-shadow-md" /> : <Copy size={24} className="text-white drop-shadow-md" />}
                    </div>
                    <span className="text-[10px] font-mono text-white/80 opacity-0 group-hover/swatch:opacity-100 transition-opacity text-center bg-black/20 rounded py-1 backdrop-blur-md">
                        {c}
                    </span>
                </div>
            ))}
        </div>
        
        {/* Hex Codes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-auto">
            {colors.map((c, i) => (
                <button 
                    key={i} 
                    onClick={() => copyToClipboard(c)}
                    className={`
                        py-2 px-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 
                        text-xs font-mono text-white/60 hover:text-white transition-all text-center truncate relative
                        ${copied === c ? 'border-green-500/50 text-green-400' : ''}
                    `}
                >
                    {copied === c ? 'COPIED' : c}
                </button>
            ))}
        </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="glass-card p-10 mb-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--mid-blue)] opacity-10 blur-[80px] rounded-full pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-left">
                    <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3 font-display">
                    <Palette className="text-[var(--light-blue)]" />
                    Color Harmony Engine
                    </h1>
                    <p className="text-white/60 max-w-lg">
                        Instantly generate mathematically balanced color schemes based on color theory rules.
                    </p>
                </div>
                
                {/* Base Color Picker */}
                <div className="flex flex-col items-center gap-4 bg-black/20 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Base Color</label>
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <div className="w-16 h-16 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.3)] ring-4 ring-white/10 overflow-hidden cursor-pointer hover:scale-105 transition-transform">
                                <input 
                                    type="color" 
                                    value={baseColor} 
                                    onChange={(e) => setBaseColor(e.target.value.toUpperCase())}
                                    className="absolute -inset-1 w-[200%] h-[200%] opacity-0 cursor-pointer"
                                />
                                <div className="w-full h-full" style={{background: baseColor}}></div>
                            </div>
                            <button 
                                onClick={randomizeColor}
                                className="absolute -bottom-2 -right-2 p-2 bg-[var(--bg-card)] rounded-full border border-white/10 hover:border-white/30 text-white/60 hover:text-white shadow-lg transition-all hover:rotate-180"
                            >
                                <RefreshCcw size={14} />
                            </button>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                             <input 
                                type="text" 
                                value={baseColor} 
                                onChange={(e) => {
                                    const val = e.target.value;
                                    setBaseColor(val.startsWith('#') ? val : '#' + val);
                                }}
                                className="w-28 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white font-mono text-center uppercase focus:outline-none focus:border-[var(--mid-blue)]"
                                maxLength={7}
                             />
                             <div className="text-[10px] text-white/30 text-center font-mono">
                                 H:{Math.round(rgbToHsl(hexToRgb(baseColor)?.r || 0, hexToRgb(baseColor)?.g || 0, hexToRgb(baseColor)?.b || 0).h)}°
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex overflow-x-auto pb-4 gap-2 mb-6 custom-scrollbar">
            {[
                { id: 'all', label: 'All Harmonies' },
                { id: 'complementary', label: 'Complementary' },
                { id: 'analogous', label: 'Analogous' },
                { id: 'triadic', label: 'Triadic' },
                { id: 'tetradic', label: 'Tetradic' },
                { id: 'monochromatic', label: 'Monochromatic' }
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveType(tab.id)}
                    className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border ${
                        activeType === tab.id 
                        ? 'bg-white text-black border-white' 
                        : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
                    }`}
                >
                    {tab.label}
                </button>
            ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {(activeType === 'all' || activeType === 'complementary') && (
                <HarmonyCard 
                    title="Complementary" 
                    colors={harmonies.complementary} 
                    description="Two colors opposite each other on the color wheel. High contrast."
                />
            )}
            
            {(activeType === 'all' || activeType === 'analogous') && (
                <HarmonyCard 
                    title="Analogous" 
                    colors={harmonies.analogous} 
                    description="Colors that are next to each other on the color wheel. Serene and comfortable."
                />
            )}

            {(activeType === 'all' || activeType === 'splitComplementary') && (
                <HarmonyCard 
                    title="Split Complementary" 
                    colors={harmonies.splitComplementary} 
                    description="A base color plus two colors adjacent to its complement. Strong visual contrast."
                />
            )}

            {(activeType === 'all' || activeType === 'triadic') && (
                <HarmonyCard 
                    title="Triadic" 
                    colors={harmonies.triadic} 
                    description="Three colors evenly spaced around the color wheel. Vibrant and balanced."
                />
            )}

            {(activeType === 'all' || activeType === 'tetradic') && (
                <HarmonyCard 
                    title="Tetradic (Double Comp)" 
                    colors={harmonies.tetradic} 
                    description="Four colors arranged into two complementary pairs. Rich and complex."
                />
            )}

            {(activeType === 'all' || activeType === 'monochromatic') && (
                <div className="md:col-span-2 xl:col-span-1">
                    <HarmonyCard 
                        title="Monochromatic" 
                        colors={harmonies.monochromatic} 
                        description="Variations in lightness and saturation of a single base color. Clean and cohesive."
                    />
                </div>
            )}
        </div>

      </div>
    </div>
  );
};