
import React, { useState, useEffect } from 'react';
import { hexToRgb, rgbToHsl, rgbToCmyk, getContrastRatio, getWCAGRating, generateHarmonies } from '../utils/colorUtils';
import { Copy, Check, RefreshCcw, Eye, Palette } from 'lucide-react';

export const ColorConverter: React.FC = () => {
  const [input, setInput] = useState('#4F46E5');
  const [copied, setCopied] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>(['#4F46E5']);
  
  const [values, setValues] = useState({
    hex: '#4F46E5',
    rgb: 'rgb(79, 70, 229)',
    hsl: 'hsl(243, 75%, 59%)',
    cmyk: 'cmyk(66%, 69%, 0%, 10%)'
  });

  const [activeTab, setActiveTab] = useState<'hex' | 'rgb' | 'hsl' | 'cmyk'>('hex');

  const updateValues = (hex: string) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return;
    
    const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
    const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

    setValues({
        hex: hex.toUpperCase(),
        rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
        hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
        cmyk: `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`
    });
    
    // Add to history if unique and full hex
    if (hex.length === 7 && !history.includes(hex)) {
        setHistory(prev => [hex, ...prev].slice(0, 5));
    }
  };

  useEffect(() => {
    if (/^#[0-9A-F]{6}$/i.test(input)) {
        updateValues(input);
    }
  }, [input]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 2000);
  };
  
  const downloadJSON = () => {
    const data = JSON.stringify(values, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `color-${values.hex.replace('#', '')}.json`;
    a.click();
  };

  const harmonies = generateHarmonies(values.hex);
  const contrastWhite = getContrastRatio(values.hex, '#FFFFFF');
  const contrastBlack = getContrastRatio(values.hex, '#000000');
  const wcagWhite = getWCAGRating(contrastWhite);
  const wcagBlack = getWCAGRating(contrastBlack);

  const ValueCard = ({ label, value }: { label: string, value: string }) => (
    <div className="glass-card p-6 flex flex-col justify-between group hover:border-[var(--mid-blue)]/30 transition-all relative overflow-hidden">
        <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
        <div>
            <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">{label}</div>
            <div className="text-lg md:text-xl lg:text-2xl font-mono text-white mb-6 truncate select-all">{value}</div>
        </div>
        <button 
            onClick={() => copyToClipboard(value)}
            className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center gap-2 text-sm font-medium transition-colors text-white/70 hover:text-white"
        >
            {copied === value ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
            {copied === value ? 'Copied' : 'Copy'}
        </button>
    </div>
  );

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-6xl mx-auto">
        
        <div className="glass-card p-10 mb-12 flex flex-col items-center justify-center text-center relative overflow-hidden">
           <div className="absolute inset-0 bg-gradient-to-b from-[var(--mid-blue)]/10 to-transparent pointer-events-none"></div>
           <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 relative z-10 flex items-center justify-center gap-3">
               <RefreshCcw className="text-[var(--light-blue)]" /> Color Picker & Explorer
           </h1>
           <p className="text-white/60 relative z-10">Analyze, convert, and explore color variations in one place.</p>
        </div>

        {/* Input Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            <div className="lg:col-span-1 glass-card p-6 flex flex-col items-center justify-center">
                 <div className="w-40 h-40 md:w-48 md:h-48 rounded-full shadow-[0_0_50px_rgba(0,0,0,0.5)] border-4 border-white/10 mb-6 relative group overflow-hidden">
                     <input type="color" value={values.hex} onChange={e => setInput(e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] cursor-pointer opacity-0" />
                     <div className="w-full h-full" style={{ background: values.hex }}></div>
                     <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                         <span className="text-white font-medium">Click to Pick</span>
                     </div>
                 </div>
                 
                 <div className="relative w-full">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 font-mono text-xl">#</span>
                    <input 
                        type="text" 
                        value={input.replace('#', '')}
                        onChange={(e) => setInput('#' + e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-xl py-4 pl-10 pr-4 text-white text-xl font-mono focus:outline-none uppercase text-center"
                        maxLength={6}
                    />
                 </div>
                 
                 {/* History */}
                <div className="flex items-center gap-2 mt-6 justify-center flex-wrap">
                    {history.map((h, i) => (
                        <button 
                            key={i} 
                            onClick={() => setInput(h)}
                            className="w-8 h-8 rounded-full border border-white/20 hover:scale-110 transition-transform shadow-sm"
                            style={{background: h}}
                            title={h}
                        ></button>
                    ))}
                </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
                {/* Tabs */}
                <div className="flex border-b border-white/10 overflow-x-auto">
                    {['hex', 'rgb', 'hsl', 'cmyk'].map(t => (
                        <button 
                            key={t}
                            onClick={() => setActiveTab(t as any)}
                            className={`flex-1 py-3 text-sm font-bold uppercase tracking-widest transition-colors border-b-2 whitespace-nowrap px-4 ${activeTab === t ? 'border-[var(--mid-blue)] text-white' : 'border-transparent text-white/40 hover:text-white'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <div className="glass-card p-6 min-h-[250px] flex items-center justify-center text-center">
                     <div className="text-2xl md:text-3xl font-mono text-white break-words w-full">
                         {activeTab === 'hex' && values.hex}
                         {activeTab === 'rgb' && values.rgb}
                         {activeTab === 'hsl' && values.hsl}
                         {activeTab === 'cmyk' && values.cmyk}
                     </div>
                </div>

                 <button onClick={downloadJSON} className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/5 text-white/60 hover:text-white rounded-xl transition-all font-medium text-sm">
                    Download Color Data (JSON)
                 </button>
            </div>
        </div>

        {/* Info Grid: Accessibility & Harmonies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            
            {/* Accessibility */}
            <div className="glass-card p-6 md:p-8">
                <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <Eye size={20} className="text-[var(--light-blue)]" /> Accessibility
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl text-black">
                        <span className="font-bold">Text on White</span>
                        <div className="text-right">
                            <div className="text-xs font-bold opacity-60">Ratio</div>
                            <div className="text-xl font-mono font-bold">{contrastWhite}:1</div>
                        </div>
                        <div className={`px-3 py-1 rounded font-bold text-xs ${contrastWhite >= 4.5 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {wcagWhite.aaNormal}
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-black rounded-xl text-white">
                        <span className="font-bold">Text on Black</span>
                        <div className="text-right">
                            <div className="text-xs font-bold opacity-60">Ratio</div>
                            <div className="text-xl font-mono font-bold">{contrastBlack}:1</div>
                        </div>
                        <div className={`px-3 py-1 rounded font-bold text-xs ${contrastBlack >= 4.5 ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                            {wcagBlack.aaNormal}
                        </div>
                    </div>
                </div>
            </div>

            {/* Variations */}
            <div className="glass-card p-6 md:p-8">
                 <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <Palette size={20} className="text-[var(--light-blue)]" /> Variations
                </h3>
                {harmonies && (
                    <div className="space-y-4">
                        <div>
                            <span className="text-xs text-white/40 uppercase font-bold">Complementary</span>
                            <div className="flex h-12 mt-2 rounded-lg overflow-hidden">
                                {harmonies.complementary.map((c, i) => (
                                    <div key={i} className="flex-1" style={{background: c}}></div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-white/40 uppercase font-bold">Analogous</span>
                            <div className="flex h-12 mt-2 rounded-lg overflow-hidden">
                                {harmonies.analogous.map((c, i) => (
                                    <div key={i} className="flex-1" style={{background: c}}></div>
                                ))}
                            </div>
                        </div>
                         <div>
                            <span className="text-xs text-white/40 uppercase font-bold">Triadic</span>
                            <div className="flex h-12 mt-2 rounded-lg overflow-hidden">
                                {harmonies.triadic.map((c, i) => (
                                    <div key={i} className="flex-1" style={{background: c}}></div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Output Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ValueCard label="HEX" value={values.hex} />
            <ValueCard label="RGB" value={values.rgb} />
            <ValueCard label="HSL" value={values.hsl} />
            <ValueCard label="CMYK" value={values.cmyk} />
        </div>
      </div>
    </div>
  );
};
