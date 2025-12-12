import React, { useState, useRef } from 'react';
import { Upload, Download, RefreshCcw, ArrowRight } from 'lucide-react';

export const SVGRecolor: React.FC = () => {
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [colors, setColors] = useState<string[]>([]);
  const [replacements, setReplacements] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sanitizeSVG = (content: string) => {
    // Basic sanitization to remove scripts
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'image/svg+xml');
    
    // Remove scripts
    const scripts = doc.getElementsByTagName('script');
    for (let i = scripts.length - 1; i >= 0; i--) {
        scripts[i].parentNode?.removeChild(scripts[i]);
    }
    
    // Remove on* attributes (event handlers)
    const elements = doc.getElementsByTagName('*');
    for (let i = 0; i < elements.length; i++) {
        const attrs = elements[i].attributes;
        for (let j = attrs.length - 1; j >= 0; j--) {
            if (attrs[j].name.startsWith('on')) {
                elements[i].removeAttribute(attrs[j].name);
            }
        }
    }
    
    return new XMLSerializer().serializeToString(doc);
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
        const rawContent = e.target?.result as string;
        const sanitized = sanitizeSVG(rawContent);
        setSvgContent(sanitized);
        extractColors(sanitized);
    };
    reader.readAsText(file);
  };

  const extractColors = (svg: string) => {
    // Basic regex for hex and simple rgb
    const hexRegex = /#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/g;
    const found = svg.match(hexRegex) || [];
    const unique = Array.from(new Set(found));
    setColors(unique);
    const initialReplacements: Record<string, string> = {};
    unique.forEach(c => initialReplacements[c] = c);
    setReplacements(initialReplacements);
  };

  const updateReplacement = (original: string, newColor: string) => {
    setReplacements(prev => ({ ...prev, [original]: newColor }));
  };

  const getRecoloredSVG = () => {
      if (!svgContent) return '';
      let processed = svgContent;
      Object.entries(replacements).forEach(([original, newColor]) => {
          // Escape logic could be improved, but sufficient for simple hex
          const reg = new RegExp(original, 'g');
          processed = processed.replace(reg, newColor);
      });
      return processed;
  };

  const downloadSVG = () => {
      const content = getRecoloredSVG();
      const blob = new Blob([content], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'color-utility-recolored.svg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-[1600px] mx-auto">
        <div className="glass-card p-10 mb-8 text-center flex flex-col items-center">
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-3">
               <RefreshCcw className="text-[var(--light-blue)]" /> SVG Recolor
            </h1>
            <p className="text-white/60 max-w-lg">Upload any SVG vector file. We'll automatically detect its color palette so you can swap colors instantly.</p>
        </div>

        {!svgContent ? (
            <div 
                onClick={() => fileInputRef.current?.click()}
                className="glass-card p-24 border-2 border-dashed border-white/10 hover:border-[var(--light-blue)] cursor-pointer flex flex-col items-center justify-center transition-all group"
            >
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Upload size={32} className="text-white/60 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Upload SVG File</h3>
                <p className="text-white/40">Drag & drop or click to browse</p>
                <input type="file" ref={fileInputRef} className="hidden" accept=".svg" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
            </div>
        ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-350px)] min-h-[600px]">
                {/* Sidebar: Colors */}
                <div className="lg:col-span-3 glass-card p-6 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-white">Palette Map</h3>
                        <button onClick={() => { setSvgContent(null); setColors([]); }} className="text-xs text-red-400 hover:text-red-300">Reset</button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2">
                        {colors.length === 0 ? (
                            <div className="text-white/40 text-sm text-center py-10">No colors detected.</div>
                        ) : (
                            colors.map((c, i) => (
                                <div key={i} className="bg-white/5 p-3 rounded-xl border border-white/5">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[10px] font-mono text-white/40">{c}</span>
                                        <ArrowRight size={12} className="text-white/20" />
                                        <span className="text-[10px] font-mono text-[var(--light-blue)]">{replacements[c]}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg shadow-sm shrink-0 border border-white/10" style={{background: c}} title="Original"></div>
                                        <div className="relative flex-1 h-10 rounded-lg shadow-sm overflow-hidden group cursor-pointer border border-white/10">
                                            <input type="color" value={replacements[c]} onChange={e => updateReplacement(c, e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] cursor-pointer opacity-0" />
                                            <div className="w-full h-full" style={{background: replacements[c]}}></div>
                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 text-white text-xs font-bold pointer-events-none">Change</div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/10">
                        <button 
                            onClick={downloadSVG}
                            className="w-full py-4 rounded-xl bg-[var(--mid-blue)] text-white font-bold shadow-lg hover:shadow-[0_0_20px_rgba(var(--mid-blue),0.4)] transition-all flex items-center justify-center gap-2"
                        >
                            <Download size={18} /> Download SVG
                        </button>
                    </div>
                </div>

                {/* Preview Area */}
                <div className="lg:col-span-9 grid grid-cols-2 gap-4 h-full">
                    <div className="glass-card p-6 flex flex-col bg-[#1a1a1a] relative overflow-hidden">
                        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-xs text-white/60 font-bold border border-white/10 z-10">Original</div>
                        <div className="flex-1 flex items-center justify-center p-8">
                             <div className="w-full h-full flex items-center justify-center" dangerouslySetInnerHTML={{ __html: svgContent }} />
                        </div>
                    </div>
                    <div className="glass-card p-6 flex flex-col bg-[#050505] relative overflow-hidden border-2 border-[var(--mid-blue)]/20">
                         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
                        <div className="absolute top-4 left-4 bg-[var(--mid-blue)] px-3 py-1 rounded-full text-xs text-white font-bold shadow-lg z-10">Recolored</div>
                        <div className="flex-1 flex items-center justify-center p-8">
                             <div className="w-full h-full flex items-center justify-center" dangerouslySetInnerHTML={{ __html: getRecoloredSVG() }} />
                        </div>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};