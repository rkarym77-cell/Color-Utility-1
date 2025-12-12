import React, { useState } from 'react';
import { Code, Check, Copy, RefreshCw, Grid, Zap } from 'lucide-react';

export const BackgroundMaker: React.FC = () => {
  const [mode, setMode] = useState<'pattern' | 'mesh'>('pattern');
  
  // Pattern State
  const [pattern, setPattern] = useState<'dots' | 'grid' | 'lines'>('dots');
  const [bgColor, setBgColor] = useState('#0F172A');
  const [fgColor, setFgColor] = useState('#334155');
  const [opacity, setOpacity] = useState(0.2);
  const [spacing, setSpacing] = useState(24);
  const [size, setSize] = useState(2);
  const [noise, setNoise] = useState(false);

  // Mesh State
  const [meshColors, setMeshColors] = useState(['#4F46E5', '#EC4899', '#F59E0B']);
  
  const [copied, setCopied] = useState(false);

  // --- Handlers ---

  const randomizeMesh = () => {
      const rCol = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
      setMeshColors([rCol(), rCol(), rCol()]);
  };

  const getCSS = () => {
    if (mode === 'mesh') {
        return `background-color: ${bgColor};
background-image: 
  radial-gradient(at 0% 0%, ${meshColors[0]} 0px, transparent 50%),
  radial-gradient(at 100% 0%, ${meshColors[1]} 0px, transparent 50%),
  radial-gradient(at 100% 100%, ${meshColors[2]} 0px, transparent 50%);
${noise ? `/* Noise Overlay */
position: relative;
&::after {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
}` : ''}`;
    }

    const rgba = (hex: string, alpha: number) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    const color = rgba(fgColor, opacity);
    let bgImage = '';

    if (pattern === 'dots') {
      bgImage = `radial-gradient(${color} ${size}px, transparent ${size}px)`;
    } else if (pattern === 'grid') {
      bgImage = `linear-gradient(${color} ${size}px, transparent ${size}px),
linear-gradient(90deg, ${color} ${size}px, transparent ${size}px)`;
    } else {
      bgImage = `repeating-linear-gradient(45deg, ${color} 0, ${color} ${size}px, transparent 0, transparent 50%)`;
    }

    return `background-color: ${bgColor};
background-image: ${bgImage};
background-size: ${spacing}px ${spacing}px;
${noise ? `/* Noise Overlay (Optional) */
/* Add an overlay div or pseudo-element with noise texture */` : ''}`;
  };

  const copyCSS = () => {
    navigator.clipboard.writeText(getCSS());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const noiseUrl = "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E";

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 flex items-center justify-end mb-4">
            <div className="flex bg-white/5 p-1 rounded-xl">
                <button onClick={() => setMode('pattern')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'pattern' ? 'bg-[var(--mid-blue)] text-white' : 'text-white/60 hover:text-white'}`}>Patterns</button>
                <button onClick={() => setMode('mesh')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'mesh' ? 'bg-[var(--mid-blue)] text-white' : 'text-white/60 hover:text-white'}`}>Mesh Gradient</button>
            </div>
        </div>
        
        {/* Controls */}
        <div className="lg:col-span-4 glass-card p-6 h-fit space-y-8">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            {mode === 'pattern' ? <Grid size={20} className="text-[var(--light-blue)]" /> : <Zap size={20} className="text-[var(--light-blue)]" />}
            {mode === 'pattern' ? 'CSS Patterns' : 'Mesh Generator'}
          </h2>

          <div className="space-y-6">
            
            {/* Common: Background Color */}
            <div>
                 <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-3">Base Color</label>
                 <div className="flex items-center gap-2 bg-black/20 p-2 rounded-lg border border-white/10">
                     <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20">
                         <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] opacity-0 cursor-pointer" />
                         <div className="w-full h-full" style={{background: bgColor}}></div>
                     </div>
                     <input type="text" value={bgColor} onChange={e => setBgColor(e.target.value)} className="bg-transparent text-white font-mono text-sm outline-none w-full" />
                 </div>
            </div>

            {mode === 'pattern' && (
                <>
                    <div>
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-3">Style</label>
                    <div className="flex gap-2">
                        {['dots', 'grid', 'lines'].map(p => (
                        <button
                            key={p}
                            onClick={() => setPattern(p as any)}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize border transition-all ${
                            pattern === p ? 'bg-[var(--mid-blue)] border-[var(--mid-blue)] text-white' : 'border-white/10 text-white/60 hover:border-white/30'
                            }`}
                        >
                            {p}
                        </button>
                        ))}
                    </div>
                    </div>

                    <div>
                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-3">Pattern Color</label>
                     <div className="flex items-center gap-2 bg-black/20 p-2 rounded-lg border border-white/10">
                         <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20">
                             <input type="color" value={fgColor} onChange={e => setFgColor(e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] opacity-0 cursor-pointer" />
                             <div className="w-full h-full" style={{background: fgColor}}></div>
                         </div>
                         <input type="text" value={fgColor} onChange={e => setFgColor(e.target.value)} className="bg-transparent text-white font-mono text-sm outline-none w-full" />
                     </div>
                    </div>

                    <div>
                    <div className="flex justify-between mb-1">
                        <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Spacing</label>
                        <span className="text-xs text-white/60">{spacing}px</span>
                    </div>
                    <input type="range" min="10" max="100" value={spacing} onChange={e => setSpacing(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                    </div>

                    <div>
                    <div className="flex justify-between mb-1">
                        <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Opacity</label>
                        <span className="text-xs text-white/60">{Math.round(opacity * 100)}%</span>
                    </div>
                    <input type="range" min="0.05" max="1" step="0.05" value={opacity} onChange={e => setOpacity(parseFloat(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                    </div>

                    <div>
                    <div className="flex justify-between mb-1">
                        <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Size</label>
                        <span className="text-xs text-white/60">{size}px</span>
                    </div>
                    <input type="range" min="1" max="10" value={size} onChange={e => setSize(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                    </div>
                </>
            )}

            {mode === 'mesh' && (
                <>
                    <div className="flex items-center justify-between">
                         <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Mesh Points</label>
                         <button onClick={randomizeMesh} className="text-xs text-[var(--light-blue)] flex items-center gap-1 hover:text-white"><RefreshCw size={12}/> Randomize</button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {meshColors.map((c, i) => (
                             <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-white/20 cursor-pointer group">
                                 <input type="color" value={c} onChange={e => { const n = [...meshColors]; n[i] = e.target.value; setMeshColors(n); }} className="absolute -inset-1 w-[200%] h-[200%] opacity-0 cursor-pointer" />
                                 <div className="w-full h-full" style={{background: c}}></div>
                                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 bg-black/40 text-white font-mono text-[10px]">{c}</div>
                             </div>
                        ))}
                    </div>
                </>
            )}

            {/* Noise Toggle */}
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <span className="text-sm text-white font-medium">Add Noise Texture</span>
                <button 
                  onClick={() => setNoise(!noise)}
                  className={`w-10 h-6 rounded-full relative transition-colors ${noise ? 'bg-[var(--mid-blue)]' : 'bg-white/10'}`}
                >
                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${noise ? 'translate-x-4' : ''}`}></div>
                </button>
            </div>

          </div>
        </div>

        {/* Preview & Code */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass-card p-2 h-[500px] relative overflow-hidden flex items-center justify-center border border-white/20">
             <div className="w-full h-full rounded-xl shadow-2xl border border-white/5 relative overflow-hidden transition-all duration-500" style={{
                 backgroundColor: bgColor,
                 backgroundImage: mode === 'pattern' 
                    ? pattern === 'dots' 
                        ? `radial-gradient(${fgColor}${Math.round(opacity*255).toString(16).padStart(2,'0')} ${size}px, transparent ${size}px)`
                        : pattern === 'grid'
                            ? `linear-gradient(${fgColor}${Math.round(opacity*255).toString(16).padStart(2,'0')} ${size}px, transparent ${size}px), linear-gradient(90deg, ${fgColor}${Math.round(opacity*255).toString(16).padStart(2,'0')} ${size}px, transparent ${size}px)`
                            : `repeating-linear-gradient(45deg, ${fgColor}${Math.round(opacity*255).toString(16).padStart(2,'0')} 0, ${fgColor}${Math.round(opacity*255).toString(16).padStart(2,'0')} ${size}px, transparent 0, transparent 50%)`
                    : `radial-gradient(at 0% 0%, ${meshColors[0]} 0px, transparent 50%), radial-gradient(at 100% 0%, ${meshColors[1]} 0px, transparent 50%), radial-gradient(at 100% 100%, ${meshColors[2]} 0px, transparent 50%)`,
                 backgroundSize: mode === 'pattern' ? `${spacing}px ${spacing}px` : 'cover'
             }}>
                 {noise && (
                     <div className="absolute inset-0 opacity-5 pointer-events-none mix-blend-overlay" style={{ backgroundImage: `url("${noiseUrl}")` }}></div>
                 )}
             </div>
             <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur px-3 py-1 rounded text-xs text-white/60 font-mono">
                Live Preview
             </div>
          </div>

          <div className="glass-card p-0 overflow-hidden">
             <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-2 text-white font-medium">
                   <Code size={18} /> CSS Output
                </div>
                <button 
                  onClick={copyCSS}
                  className="px-3 py-1.5 rounded bg-[var(--mid-blue)]/20 hover:bg-[var(--mid-blue)]/40 text-[var(--light-blue)] text-xs font-bold transition-colors flex items-center gap-2"
                >
                   {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy CSS'}
                </button>
             </div>
             <pre className="p-6 text-sm font-mono text-[var(--light-blue)] bg-[#050505] overflow-x-auto custom-scrollbar">
                {getCSS()}
             </pre>
          </div>
        </div>

      </div>
    </div>
  );
};