
import React, { useState, useEffect, useRef } from 'react';
import { ThemeMode, Language } from '../types';
import { 
  Layers, Circle, BoxSelect, Grid, 
  RefreshCcw, Download, Copy, Check, 
  Plus, Trash2, Settings2, 
  Code, Repeat
} from 'lucide-react';
import { t } from '../utils/translations';

interface GradientToolProps {
  mode: ThemeMode;
  language: Language;
}

type GradientType = 'linear' | 'radial' | 'conic' | 'mesh' | 'repeating-linear' | 'repeating-radial';

interface ColorStop {
  id: string;
  color: string;
  position: number;
}

export const GradientTool: React.FC<GradientToolProps> = ({ mode, language }) => {
  // --- State ---
  const [gradientType, setGradientType] = useState<GradientType>('linear');
  const [angle, setAngle] = useState(135);
  const [stops, setStops] = useState<ColorStop[]>([
    { id: '1', color: '#6366f1', position: 0 },
    { id: '2', color: '#a855f7', position: 50 },
    { id: '3', color: '#ec4899', position: 100 }
  ]);
  const [activeStep, setActiveStep] = useState(1); // 1: Type, 2: Colors, 3: Export (Visual only)
  const [copied, setCopied] = useState(false);

  // Mesh state (simulated with 4 corner colors)
  const [meshColors, setMeshColors] = useState(['#4F46E5', '#EC4899', '#F59E0B', '#10B981']);

  // --- Logic ---

  const getGradientCSS = () => {
    if (gradientType === 'mesh') {
      return `background-color: #000000;
background-image:
  radial-gradient(at 0% 0%, ${meshColors[0]} 0%, transparent 50%),
  radial-gradient(at 100% 0%, ${meshColors[1]} 0%, transparent 50%),
  radial-gradient(at 100% 100%, ${meshColors[2]} 0%, transparent 50%),
  radial-gradient(at 0% 100%, ${meshColors[3]} 0%, transparent 50%)`;
    }

    const sortedStops = [...stops].sort((a, b) => a.position - b.position);
    const stopString = sortedStops.map(s => `${s.color} ${s.position}%`).join(', ');

    switch (gradientType) {
      case 'linear':
        return `background: linear-gradient(${angle}deg, ${stopString})`;
      case 'radial':
        return `background: radial-gradient(circle at center, ${stopString})`;
      case 'conic':
        return `background: conic-gradient(from ${angle}deg at center, ${stopString})`;
      case 'repeating-linear':
        return `background: repeating-linear-gradient(${angle}deg, ${stopString})`;
      case 'repeating-radial':
        return `background: repeating-radial-gradient(circle at center, ${stopString})`;
      default:
        return '';
    }
  };

  // Helper for inline style object
  const getPreviewStyle = () => {
      if (gradientType === 'mesh') {
          return {
              backgroundColor: '#000000',
              backgroundImage: `
                radial-gradient(at 0% 0%, ${meshColors[0]} 0%, transparent 50%),
                radial-gradient(at 100% 0%, ${meshColors[1]} 0%, transparent 50%),
                radial-gradient(at 100% 100%, ${meshColors[2]} 0%, transparent 50%),
                radial-gradient(at 0% 100%, ${meshColors[3]} 0%, transparent 50%)
              `
          }
      }
      return { background: getGradientCSS().replace('background: ', '') };
  }

  const handleAddStop = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    // Find biggest gap
    const sorted = [...stops].sort((a, b) => a.position - b.position);
    let maxGap = 0;
    let insertPos = 50;
    
    // Check first gap
    if (sorted.length > 0 && sorted[0].position > maxGap) {
        maxGap = sorted[0].position;
        insertPos = maxGap / 2;
    }
    // Check internal gaps
    for (let i = 0; i < sorted.length - 1; i++) {
        const gap = sorted[i+1].position - sorted[i].position;
        if (gap > maxGap) {
            maxGap = gap;
            insertPos = sorted[i].position + (gap / 2);
        }
    }
    // Check last gap
    if (sorted.length > 0) {
        const lastGap = 100 - sorted[sorted.length-1].position;
        if (lastGap > maxGap) {
            insertPos = sorted[sorted.length-1].position + (lastGap / 2);
        }
    }

    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    setStops([...stops, { id: newId, color: randomColor, position: Math.round(insertPos) }]);
    setActiveStep(2);
  };

  const handleUpdateStop = (id: string, field: keyof ColorStop, value: string | number) => {
    setStops(stops.map(s => s.id === id ? { ...s, [field]: value } : s));
    setActiveStep(2);
  };

  const handleRemoveStop = (id: string) => {
    if (stops.length <= 2) return;
    setStops(stops.filter(s => s.id !== id));
  };

  const handleRandomize = () => {
    const rCol = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
    
    if (gradientType === 'mesh') {
      setMeshColors([rCol(), rCol(), rCol(), rCol()]);
    } else {
      setAngle(Math.floor(Math.random() * 360));
      const newStops = stops.map(s => ({ ...s, color: rCol() }));
      setStops(newStops);
    }
  };

  const copyCSS = () => {
    navigator.clipboard.writeText(getGradientCSS() + ';');
    setCopied(true);
    setActiveStep(3);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSVG = () => {
    const sortedStops = [...stops].sort((a, b) => a.position - b.position);
    let svgContent = '';
    
    if (gradientType === 'linear' || gradientType === 'repeating-linear') {
        const x1 = Math.round(50 + 50 * Math.cos((angle - 90) * Math.PI / 180));
        const y1 = Math.round(50 + 50 * Math.sin((angle - 90) * Math.PI / 180));
        const x2 = Math.round(50 + 50 * Math.cos((angle + 90) * Math.PI / 180));
        const y2 = Math.round(50 + 50 * Math.sin((angle + 90) * Math.PI / 180));
        
        svgContent = `
        <linearGradient id="grad" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%" ${gradientType === 'repeating-linear' ? 'spreadMethod="repeat"' : ''}>
            ${sortedStops.map(s => `<stop offset="${s.position}%" stop-color="${s.color}" />`).join('')}
        </linearGradient>
        <rect width="100%" height="100%" fill="url(#grad)" />`;
    } else if (gradientType === 'radial' || gradientType === 'repeating-radial') {
        svgContent = `
        <radialGradient id="grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%" ${gradientType === 'repeating-radial' ? 'spreadMethod="repeat"' : ''}>
            ${sortedStops.map(s => `<stop offset="${s.position}%" stop-color="${s.color}" />`).join('')}
        </radialGradient>
        <rect width="100%" height="100%" fill="url(#grad)" />`;
    } else {
        // Fallback for complex types to a simple image/rect
        alert("SVG Export for this type is simulated for now.");
        return;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600">${svgContent}</svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gradient.svg';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setActiveStep(3);
  };

  return (
    <div className="w-full text-[var(--text-main)] font-sans animate-fade-in-up">
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-160px)]">
        
        {/* --- LEFT PANEL: Narrative & Progress --- */}
        <div className="relative w-full lg:w-1/3 p-6 md:p-8 lg:p-12 flex flex-col justify-between overflow-hidden">
          {/* Blurred Background */}
          <div className="absolute inset-0 z-0">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,#1e1b4b_0%,transparent_50%)] opacity-60"></div>
             <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,#312e81_0%,transparent_50%)] opacity-40"></div>
             <div 
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-20 blur-[100px] transition-all duration-1000"
                style={getPreviewStyle()}
             ></div>
          </div>

          {/* Content */}
          <div className="relative z-10 dark-preserve p-4 rounded-xl mt-4 lg:mt-0">
            <div className="flex items-center gap-3 mb-6 lg:mb-8">
               <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shadow-lg">
                  <Layers size={20} className="text-[var(--light-blue)] lg:w-6 lg:h-6" />
               </div>
               <span className="font-bold tracking-wider text-xs lg:text-sm text-white/60 uppercase">{t("Gradient Creator", language)}</span>
            </div>
            
            <h1 className="text-4xl lg:text-7xl font-bold leading-tight mb-4 lg:mb-6 font-display">
              {t("Design with Infinite Flow.", language).split('Infinite Flow').map((part, i) => i === 0 ? <React.Fragment key={i}>{part}<span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[var(--light-blue)]">Infinite Flow</span></React.Fragment> : <React.Fragment key={i}>{part}</React.Fragment>)}
            </h1>
            <p className="text-white/40 text-lg lg:text-xl leading-relaxed max-w-md">
              Craft professional, high-fidelity gradients for your next project. 
              Export to CSS, SVG, or JSON in seconds.
            </p>
          </div>

          {/* Step Indicator */}
          <div className="relative z-10 mt-8 lg:mt-0 space-y-8 hidden lg:block dark-preserve p-6 rounded-xl">
             {[
                { step: 1, label: t("Choose Style", language), desc: 'Linear, Radial, Conic, Mesh' },
                { step: 2, label: t("Adjust Colors", language), desc: 'Fine-tune stops & positions' },
                { step: 3, label: t("Export Asset", language), desc: 'Get CSS or SVG code' }
             ].map((s, i) => (
                <div key={i} className={`flex gap-4 group transition-all duration-300 ${activeStep === s.step ? 'opacity-100' : 'opacity-40'}`}>
                    <div className="flex flex-col items-center">
                        <div className={`
                           w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border transition-all duration-300
                           ${activeStep === s.step ? 'bg-[var(--mid-blue)] border-[var(--mid-blue)] text-white shadow-[0_0_15px_var(--mid-blue)]' : 'border-white/20 text-white bg-transparent'}
                        `}>
                            {s.step}
                        </div>
                        {i !== 2 && <div className="w-px h-12 bg-white/10 mt-2"></div>}
                    </div>
                    <div className="pt-1">
                        <h4 className="font-bold text-lg text-white">{s.label}</h4>
                        <p className="text-sm text-white/50">{s.desc}</p>
                    </div>
                </div>
             ))}
          </div>
        </div>

        {/* --- RIGHT PANEL: Controls & Preview --- */}
        <div className="w-full lg:w-2/3 p-4 lg:p-8 flex items-center justify-center">
          <div className="w-full max-w-5xl glass-card bg-[var(--bg-deep)] border border-white/5 shadow-2xl rounded-[24px] lg:rounded-[32px] overflow-hidden flex flex-col h-auto min-h-[600px] lg:h-[85vh]">
             
             {/* 1. Top Bar: Type Selector */}
             <div className="p-4 lg:p-8 border-b border-white/5 flex flex-col xl:flex-row items-center justify-between gap-6">
                 <div className="flex flex-wrap gap-2 bg-[var(--bg-input)] p-1.5 rounded-2xl border border-white/5 w-full xl:w-auto">
                     {(['linear', 'radial', 'conic', 'mesh', 'repeating-linear', 'repeating-radial'] as GradientType[]).map((t) => (
                         <button
                            key={t}
                            onClick={() => { setGradientType(t); setActiveStep(1); }}
                            className={`
                                flex-1 px-3 py-3 lg:px-4 rounded-xl text-[10px] lg:text-xs font-bold capitalize flex items-center justify-center gap-2 transition-all whitespace-nowrap
                                ${gradientType === t ? 'bg-[var(--bg-card)] text-[var(--text-main)] shadow-lg border border-white/5' : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'}
                            `}
                            title={t}
                         >
                            {t === 'linear' && <Layers size={16} />}
                            {t === 'radial' && <Circle size={16} />}
                            {t === 'conic' && <BoxSelect size={16} />}
                            {t === 'mesh' && <Grid size={16} />}
                            {t === 'repeating-linear' && <div className="flex items-center"><Layers size={14} /><Repeat size={10} className="-mr-1"/></div>}
                            {t === 'repeating-radial' && <div className="flex items-center"><Circle size={14} /><Repeat size={10} className="-mr-1"/></div>}
                            <span className="hidden sm:inline">{t.replace('repeating-', 'Rep. ')}</span>
                         </button>
                     ))}
                 </div>

                 <div className="flex items-center gap-3 w-full xl:w-auto">
                    <button onClick={handleRandomize} className="flex-1 xl:flex-none px-4 py-3 rounded-xl bg-[var(--bg-input)] hover:bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all border border-white/5 flex items-center justify-center gap-2 font-bold text-sm">
                        <RefreshCcw size={16} /> Randomize
                    </button>
                    <button className="px-4 py-3 rounded-xl bg-[var(--bg-input)] hover:bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-all border border-white/5">
                        <Settings2 size={18} />
                    </button>
                 </div>
             </div>

             {/* 2. Main Workspace */}
             <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                 
                 {/* Preview Area */}
                 <div className="flex-1 p-6 lg:p-12 bg-[var(--bg-deep)] relative flex items-center justify-center min-h-[300px] lg:min-h-[400px]">
                     {/* Checkerboard bg */}
                     <div className="absolute inset-4 lg:inset-8 rounded-3xl opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                     
                     <div 
                        className="w-full h-full rounded-3xl shadow-[0_30px_80px_rgba(0,0,0,0.6)] border border-white/5 relative overflow-hidden transition-all duration-500"
                        style={getPreviewStyle()}
                     >
                        <div className="absolute bottom-6 right-6 px-4 py-2 bg-black/60 backdrop-blur-md rounded-xl border border-white/10 text-xs font-mono text-white/50">
                            {t("Live UI Preview", language)}
                        </div>
                     </div>
                 </div>

                 {/* Controls Sidebar */}
                 <div className="w-full lg:w-[360px] bg-[var(--bg-card)] border-t lg:border-t-0 lg:border-l border-white/5 flex flex-col max-h-[50vh] lg:max-h-none">
                     
                     {/* Scrollable Settings */}
                     <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-8 custom-scrollbar">
                        
                        {/* Angle */}
                        {gradientType !== 'mesh' && !gradientType.includes('radial') && (
                            <div>
                                <div className="flex justify-between text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mb-4">
                                    <span>Angle</span>
                                    <span>{angle}°</span>
                                </div>
                                <div className="relative h-8 flex items-center">
                                    <input 
                                        type="range" min="0" max="360" value={angle}
                                        onChange={(e) => setAngle(parseInt(e.target.value))}
                                        className="w-full h-2 bg-[var(--bg-input)] rounded-full appearance-none cursor-pointer accent-[var(--light-blue)]"
                                    />
                                </div>
                            </div>
                        )}

                        {/* Stops / Mesh Colors */}
                        <div>
                             <div className="flex justify-between items-center mb-6">
                                <label className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest">
                                    {gradientType === 'mesh' ? 'Mesh Points' : 'Color Stops'}
                                </label>
                                {gradientType !== 'mesh' && (
                                    <button onClick={handleAddStop} className="p-2 bg-[var(--bg-input)] hover:bg-[var(--bg-card)] rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors">
                                        <Plus size={16} />
                                    </button>
                                )}
                             </div>

                             <div className="space-y-4">
                                {gradientType === 'mesh' ? (
                                    <div className="grid grid-cols-2 gap-4">
                                        {meshColors.map((color, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-input)] border border-white/5">
                                                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 cursor-pointer shadow-sm">
                                                    <input type="color" value={color} onChange={(e) => {
                                                        const newColors = [...meshColors];
                                                        newColors[i] = e.target.value;
                                                        setMeshColors(newColors);
                                                        setActiveStep(2);
                                                    }} className="absolute -inset-1 w-[200%] h-[200%] opacity-0 cursor-pointer" />
                                                    <div className="w-full h-full" style={{background: color}}></div>
                                                </div>
                                                <span className="text-xs font-mono text-[var(--text-muted)] font-bold">{color}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    stops.map((stop) => (
                                        <div key={stop.id} className="group p-4 rounded-2xl bg-[var(--bg-input)] border border-white/5 hover:border-white/20 transition-all">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 cursor-pointer shadow-md">
                                                    <input 
                                                        type="color" value={stop.color}
                                                        onChange={(e) => handleUpdateStop(stop.id, 'color', e.target.value)}
                                                        className="absolute -inset-1 w-[200%] h-[200%] opacity-0 cursor-pointer"
                                                    />
                                                    <div className="w-full h-full" style={{background: stop.color}}></div>
                                                </div>
                                                <input 
                                                    type="text" value={stop.color}
                                                    onChange={(e) => handleUpdateStop(stop.id, 'color', e.target.value)}
                                                    className="w-24 bg-transparent text-sm font-mono text-[var(--text-main)] focus:outline-none uppercase font-bold"
                                                />
                                                <button 
                                                    onClick={() => handleRemoveStop(stop.id)}
                                                    className="ml-auto text-[var(--text-muted)] hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-2"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                            <input 
                                                type="range" min="0" max="100" value={stop.position}
                                                onChange={(e) => handleUpdateStop(stop.id, 'position', parseInt(e.target.value))}
                                                className="w-full h-1.5 bg-[var(--bg-deep)] rounded-full appearance-none cursor-pointer accent-[var(--text-main)]"
                                            />
                                        </div>
                                    ))
                                )}
                             </div>
                        </div>

                     </div>

                     {/* Footer Actions */}
                     <div className="p-6 lg:p-8 border-t border-white/5 bg-[var(--bg-deep)]">
                        <div className="grid grid-cols-2 gap-4">
                            <button 
                                onClick={copyCSS}
                                className="py-4 px-6 rounded-xl bg-[var(--bg-input)] hover:bg-[var(--bg-card)] border border-white/5 text-[var(--text-main)] text-sm font-bold flex items-center justify-center gap-2 transition-all"
                            >
                                {copied ? <Check size={18} className="text-green-400" /> : <Code size={18} />}
                                {copied ? t("Copied", language) : 'Copy CSS'}
                            </button>
                            <button 
                                onClick={downloadSVG}
                                className="py-4 px-6 rounded-xl bg-[var(--mid-blue)] hover:bg-[var(--mid-blue)]/80 text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(var(--mid-blue),0.3)]"
                            >
                                <Download size={18} />
                                SVG
                            </button>
                        </div>
                     </div>

                 </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
