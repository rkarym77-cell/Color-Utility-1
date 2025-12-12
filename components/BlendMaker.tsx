import React, { useState } from 'react';
import { interpolateColor } from '../utils/colorUtils';
import { Copy, ArrowRight, Layers } from 'lucide-react';

export const BlendMaker: React.FC = () => {
  const [color1, setColor1] = useState('#4F46E5');
  const [color2, setColor2] = useState('#EC4899');
  const [steps, setSteps] = useState(6);
  
  const generateBlend = () => {
    const palette = [];
    for (let i = 0; i < steps; i++) {
        const factor = i / (steps - 1);
        palette.push(interpolateColor(color1, color2, factor));
    }
    return palette;
  };

  const palette = generateBlend();

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-5xl mx-auto">
        <div className="glass-card p-10 mb-10 text-center">
             <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <Layers className="text-[var(--light-blue)]" /> Blend Maker
            </h1>
            <p className="text-white/60">Generate smooth color scales between two colors.</p>
        </div>

        {/* Controls */}
        <div className="glass-card p-8 mb-10 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
           <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg relative cursor-pointer group">
                  <input type="color" value={color1} onChange={e => setColor1(e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] cursor-pointer opacity-0" />
                  <div className="w-full h-full" style={{background: color1}}></div>
              </div>
              <input type="text" value={color1} onChange={e => setColor1(e.target.value)} className="w-24 bg-black/20 border border-white/10 rounded px-2 py-1 text-center text-white font-mono uppercase" />
           </div>

           <div className="flex flex-col items-center gap-2 flex-1 max-w-xs">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Steps: {steps}</label>
              <input 
                type="range" min="3" max="20" value={steps} onChange={e => setSteps(parseInt(e.target.value))} 
                className="w-full h-2 bg-black/40 rounded-lg appearance-none cursor-pointer accent-[var(--light-blue)]"
              />
              <ArrowRight className="text-white/20 mt-2" />
           </div>

           <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg relative cursor-pointer group">
                  <input type="color" value={color2} onChange={e => setColor2(e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] cursor-pointer opacity-0" />
                  <div className="w-full h-full" style={{background: color2}}></div>
              </div>
              <input type="text" value={color2} onChange={e => setColor2(e.target.value)} className="w-24 bg-black/20 border border-white/10 rounded px-2 py-1 text-center text-white font-mono uppercase" />
           </div>
        </div>

        {/* Result */}
        <div className="glass-card p-2 md:p-6 overflow-hidden">
            <div className="flex h-40 md:h-64 rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                {palette.map((c, i) => (
                    <div 
                        key={i} 
                        className="flex-1 relative group cursor-pointer transition-all hover:flex-[1.5]" 
                        style={{background: c}}
                        onClick={() => navigator.clipboard.writeText(c)}
                    >
                         <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
                            <span className="font-mono text-white font-bold text-sm md:text-lg mb-2">{c}</span>
                            <span className="text-[10px] text-white/60 bg-black/40 px-2 py-1 rounded">Click to Copy</span>
                         </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-8 flex justify-center">
                 <button 
                    onClick={() => navigator.clipboard.writeText(JSON.stringify(palette))}
                    className="cta-button shadow-lg flex items-center gap-2"
                 >
                    <Copy size={18} /> Copy Array
                 </button>
            </div>
        </div>
      </div>
    </div>
  );
};