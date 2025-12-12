
import React, { useState, useEffect } from 'react';
import { getContrastRatio, getWCAGRating, hexToRgb, rgbToHex } from '../utils/colorUtils';
import { CheckCircle, XCircle, RefreshCcw, Wand2 } from 'lucide-react';
import { Palette } from '../types';

interface ContrastCheckerProps {
    initialPalette?: Palette | null;
}

export const ContrastChecker: React.FC<ContrastCheckerProps> = ({ initialPalette }) => {
  const [bg, setBg] = useState('#0F172A');
  const [fg, setFg] = useState('#FFFFFF');
  const [fontSize, setFontSize] = useState(18);
  const [isBold, setIsBold] = useState(false);
  
  useEffect(() => {
      if (initialPalette && initialPalette.colors.length >= 2) {
          setBg(initialPalette.colors[0]);
          setFg(initialPalette.colors[1] || '#FFFFFF');
      }
  }, [initialPalette]);

  const ratio = getContrastRatio(fg, bg);
  const rating = getWCAGRating(ratio);

  const swapColors = () => {
    setBg(fg);
    setFg(bg);
  };

  const smartFix = () => {
    // Simple algorithm: lighten or darken foreground until it passes AA (4.5)
    let currentFg = fg;
    let currentRatio = ratio;
    let attempts = 0;
    
    // Determine direction based on background luminance roughly
    const bgRgb = hexToRgb(bg);
    if (!bgRgb) return;
    const bgLum = (bgRgb.r * 0.299 + bgRgb.g * 0.587 + bgRgb.b * 0.114) / 255;
    const lighten = bgLum < 0.5;

    while (currentRatio < 4.5 && attempts < 50) {
        const rgb = hexToRgb(currentFg);
        if (!rgb) break;
        
        if (lighten) {
             rgb.r = Math.min(255, rgb.r + 5);
             rgb.g = Math.min(255, rgb.g + 5);
             rgb.b = Math.min(255, rgb.b + 5);
        } else {
             rgb.r = Math.max(0, rgb.r - 5);
             rgb.g = Math.max(0, rgb.g - 5);
             rgb.b = Math.max(0, rgb.b - 5);
        }
        
        currentFg = rgbToHex(rgb.r, rgb.g, rgb.b);
        currentRatio = getContrastRatio(currentFg, bg);
        attempts++;
    }
    setFg(currentFg);
  };

  const GradeBadge = ({ label, pass }: { label: string, pass: boolean }) => (
    <div className={`
      flex items-center justify-between p-4 rounded-xl border transition-all duration-300
      ${pass ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'}
    `}>
      <span className="text-white/70 font-medium text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <span className={`text-xs font-bold tracking-wider ${pass ? 'text-green-400' : 'text-red-400'}`}>
          {pass ? 'PASS' : 'FAIL'}
        </span>
        {pass ? <CheckCircle size={16} className="text-green-400" /> : <XCircle size={16} className="text-red-400" />}
      </div>
    </div>
  );

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-6xl mx-auto">
        <div className="glass-card p-6 md:p-10 mb-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 font-display">WCAG Contrast Checker</h1>
                <p className="text-white/60 text-base md:text-lg">Validate accessibility compliance with real-time feedback.</p>
            </div>
            <div className={`w-full md:w-auto px-6 py-3 rounded-xl border flex items-center justify-between md:justify-start gap-3 ${ratio >= 4.5 ? 'bg-green-500/10 border-green-500/30' : 'bg-red-500/10 border-red-500/30'}`}>
                <div className="text-right">
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">{ratio >= 4.5 ? 'Good' : 'Poor'}</div>
                    <div className={`text-3xl font-bold font-mono ${ratio >= 4.5 ? 'text-green-400' : 'text-red-400'}`}>{ratio}:1</div>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Controls */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card p-6 space-y-8">
                
                {/* Background */}
                <div>
                   <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 block">Background</label>
                   <div className="flex items-center gap-3">
                       <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-white/20 shadow-lg shrink-0 group cursor-pointer">
                           <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] cursor-pointer opacity-0" />
                           <div className="w-full h-full transition-transform group-hover:scale-110" style={{ background: bg }}></div>
                       </div>
                       <div className="flex-1 bg-black/20 border border-white/10 rounded-xl flex items-center px-4 focus-within:border-[var(--mid-blue)] focus-within:shadow-[0_0_15px_rgba(var(--mid-blue),0.2)] transition-all">
                           <span className="text-white/30 mr-2">#</span>
                           <input 
                             type="text" value={bg.replace('#','')} onChange={(e) => setBg('#' + e.target.value)} 
                             className="w-full bg-transparent py-4 text-white font-mono outline-none uppercase"
                             maxLength={6}
                           />
                       </div>
                   </div>
                </div>

                <div className="flex justify-center relative">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                    <button onClick={swapColors} className="relative z-10 p-3 rounded-full bg-[#1A1A1A] border border-white/10 hover:border-white/30 text-white/60 hover:text-white transition-all shadow-lg hover:rotate-180 duration-500">
                        <RefreshCcw size={20} />
                    </button>
                </div>

                {/* Foreground */}
                <div>
                   <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 block">Foreground (Text)</label>
                   <div className="flex items-center gap-3">
                       <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-white/20 shadow-lg shrink-0 group cursor-pointer">
                           <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] cursor-pointer opacity-0" />
                           <div className="w-full h-full transition-transform group-hover:scale-110" style={{ background: fg }}></div>
                       </div>
                       <div className="flex-1 bg-black/20 border border-white/10 rounded-xl flex items-center px-4 focus-within:border-[var(--mid-blue)] focus-within:shadow-[0_0_15px_rgba(var(--mid-blue),0.2)] transition-all">
                           <span className="text-white/30 mr-2">#</span>
                           <input 
                             type="text" value={fg.replace('#','')} onChange={(e) => setFg('#' + e.target.value)} 
                             className="w-full bg-transparent py-4 text-white font-mono outline-none uppercase"
                             maxLength={6}
                           />
                       </div>
                   </div>
                </div>

                {/* Actions */}
                <button 
                    onClick={smartFix}
                    className={`
                      w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all 
                      ${ratio < 4.5 
                        ? 'bg-[var(--mid-blue)]/20 hover:bg-[var(--mid-blue)]/30 border border-[var(--mid-blue)]/50 text-[var(--light-blue)] animate-pulse shadow-[0_0_15px_rgba(var(--mid-blue),0.2)]' 
                        : 'bg-white/5 hover:bg-white/10 border border-white/5 text-white/40 cursor-default'}
                    `}
                >
                    <Wand2 size={18} /> Smart Fix Contrast
                </button>
            </div>

            {/* Typography Controls */}
            <div className="glass-card p-6">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4 block">Simulation Settings</label>
                
                <div className="mb-4">
                    <div className="flex justify-between mb-2">
                        <span className="text-sm text-white/60">Font Size</span>
                        <span className="text-sm text-white font-mono">{fontSize}px</span>
                    </div>
                    <input 
                        type="range" min="12" max="72" value={fontSize} 
                        onChange={(e) => setFontSize(parseInt(e.target.value))}
                        className="w-full h-2 bg-black/40 rounded-lg appearance-none cursor-pointer accent-[var(--light-blue)]"
                    />
                </div>
                
                <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">Font Weight</span>
                    <button 
                        onClick={() => setIsBold(!isBold)}
                        className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all ${isBold ? 'bg-white text-black border-white' : 'bg-transparent text-white/40 border-white/10'}`}
                    >
                        {isBold ? 'Bold' : 'Regular'}
                    </button>
                </div>
            </div>
          </div>

          {/* Right: Preview */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Live Preview */}
            <div 
                className="w-full min-h-[300px] md:min-h-[400px] rounded-2xl flex flex-col items-center justify-center p-8 transition-colors duration-500 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden"
                style={{ backgroundColor: bg }}
            >
                <div className="relative z-10 text-center max-w-2xl">
                    <h2 
                        className="mb-4 transition-all duration-300"
                        style={{ color: fg, fontSize: `${Math.min(fontSize * 1.5, 48)}px`, fontWeight: isBold ? 700 : 400, lineHeight: 1.2 }}
                    >
                        Master the Spectrum
                    </h2>
                    <p 
                        className="opacity-90 transition-all duration-300"
                        style={{ color: fg, fontSize: `${Math.min(fontSize, 24)}px`, fontWeight: isBold ? 600 : 300 }}
                    >
                        The quick brown fox jumps over the lazy dog. 
                        Design accessibility ensures everyone can experience your work.
                    </p>
                </div>
            </div>

            {/* Detailed Report */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <GradeBadge label="AA - Normal Text" pass={rating.aaNormal === 'PASS'} />
                <GradeBadge label="AA - Large Text" pass={rating.aaLarge === 'PASS'} />
                <GradeBadge label="AAA - Normal Text" pass={rating.aaaNormal === 'PASS'} />
                <GradeBadge label="AAA - Large Text" pass={rating.aaaLarge === 'PASS'} />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
