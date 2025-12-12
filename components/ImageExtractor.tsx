
import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, Download, Image as ImageIcon, ChevronDown, Plus, Minus, Info, 
  FileJson, FileCode, Palette, Code, Check, FileType, Save, Copy
} from 'lucide-react';
import { extractProminentColors, ColorPoint, rgbToHex } from '../utils/colorUtils';
import { Palette as PaletteType, Language } from '../types';
import { t } from '../utils/translations';

interface ImageExtractorProps {
  onBack: () => void;
  onSavePalette?: (palette: PaletteType) => void;
  language: Language;
}

export const ImageExtractor: React.FC<ImageExtractorProps> = ({ onBack, onSavePalette, language }) => {
  const [image, setImage] = useState<string | null>(null);
  const [extractedPoints, setExtractedPoints] = useState<ColorPoint[]>([]);
  const [colorCount, setColorCount] = useState(5);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  
  // Dragging state
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hiddenCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const exportMenuRef = useRef<HTMLDivElement>(null);

  // Default placeholder image
  const placeholderImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuAYhVUBJTCf8KdIa8ttiI4M8vj5qCtQXmpPVZs17Ysg2KhF6hiPteGm8eo381yETXIOYEXfWFM5Zwz3IeO00yAGBYNujx6CXNhY4T32rnjnkJSh0R7o5OKROM7KIz4CW8gSm6kFPuwYX3TAj2dYqw1ylVgdIVnX9USkNwV_-FiOl7Xc5aj0VjPpX3ycoH9dS-fCG7Z98B_u9_T2M8YGxylkkyEAurrhfM24WsGtF_KtRigx-2RN2sM-uPBbjg9JnOVPae2pxEDNX8k";

  const currentDisplayPoints = extractedPoints.slice(0, colorCount);

  // Click outside listener for export menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
            setIsExportMenuOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const processImage = (file: File) => {
    setIsProcessing(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const res = e.target.result as string;
        setImage(res);
        setExtractedPoints([]); // Reset points for new image
      }
    };
    reader.readAsDataURL(file);
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      const canvas = hiddenCanvasRef.current;
      if (!canvas) return;
      
      // Setup hidden canvas for sampling
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      
      if (ctx) {
          ctx.drawImage(img, 0, 0);
          
          // Initial extraction if points are empty (new upload or first load)
          if (extractedPoints.length === 0) {
              try {
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const points = extractProminentColors(imageData, 20);
                setExtractedPoints(points);
              } catch (err) {
                console.error("Failed to extract colors", err);
              } finally {
                setIsProcessing(false);
              }
          } else {
             setIsProcessing(false);
          }
      }
  };

  const getColorAtPosition = (xPercent: number, yPercent: number) => {
      const canvas = hiddenCanvasRef.current;
      if (!canvas) return '#000000';
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return '#000000';

      const x = Math.min(Math.max(0, Math.floor(xPercent * canvas.width)), canvas.width - 1);
      const y = Math.min(Math.max(0, Math.floor(yPercent * canvas.height)), canvas.height - 1);

      try {
        const pixel = ctx.getImageData(x, y, 1, 1).data;
        return rgbToHex(pixel[0], pixel[1], pixel[2]);
      } catch (e) {
          return '#000000';
      }
  };

  const handlePointerDownMarker = (index: number, e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDraggingIndex(index);
  };

  const handleCopyColor = (color: string) => {
      navigator.clipboard.writeText(color);
      setCopiedColor(color);
      setTimeout(() => setCopiedColor(null), 1500);
  };

  // Global pointer events for dragging markers
  useEffect(() => {
      if (draggingIndex === null) return;

      const handlePointerMove = (e: PointerEvent) => {
          if (!containerRef.current || !contentRef.current) return;
          
          // Get content rect
          const rect = contentRef.current.getBoundingClientRect();
          
          // Calculate relative position within the content
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          
          // Clamp values 0-1
          const clampedX = Math.max(0, Math.min(1, x));
          const clampedY = Math.max(0, Math.min(1, y));
          
          // Sample new color
          const newColor = getColorAtPosition(clampedX, clampedY);
          
          setExtractedPoints(prev => {
              const next = [...prev];
              if (!next[draggingIndex]) {
                  next[draggingIndex] = { color: newColor, x: clampedX, y: clampedY };
              } else {
                  next[draggingIndex] = { ...next[draggingIndex], x: clampedX, y: clampedY, color: newColor };
              }
              return next;
          });
      };

      const handlePointerUp = () => {
          setDraggingIndex(null);
      };

      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      
      return () => {
          window.removeEventListener('pointermove', handlePointerMove);
          window.removeEventListener('pointerup', handlePointerUp);
      };
  }, [draggingIndex]);

  const handleExport = (type: 'save' | 'json' | 'css' | 'tailwind' | 'scss' | 'svg') => {
      const colors = currentDisplayPoints.map(p => p.color);
      
      if (type === 'save' && onSavePalette) {
          onSavePalette({
              name: "Extracted Palette",
              colors: colors,
              description: "Generated from image"
          });
          setIsExportMenuOpen(false);
          return;
      }

      let content = '';
      let filename = 'palette';
      let mimeType = 'text/plain';

      switch(type) {
          case 'json':
              content = JSON.stringify({ colors }, null, 2);
              filename = 'palette.json';
              mimeType = 'application/json';
              break;
          case 'css':
              content = `:root {\n${colors.map((c, i) => `  --color-${i+1}: ${c};`).join('\n')}\n}`;
              filename = 'palette.css';
              break;
          case 'scss':
              content = `${colors.map((c, i) => `$color-${i+1}: ${c};`).join('\n')}`;
              filename = 'palette.scss';
              break;
          case 'tailwind':
              content = `module.exports = {\n  theme: {\n    extend: {\n      colors: {\n${colors.map((c, i) => `        'brand-${(i+1)*100}': '${c}',`).join('\n')}\n      }\n    }\n  }\n}`;
              filename = 'tailwind.config.js';
              break;
          case 'svg':
              const rects = colors.map((c, i) => `<rect x="${i * 50}" y="0" width="50" height="50" fill="${c}" />`).join('');
              content = `<svg xmlns="http://www.w3.org/2000/svg" width="${colors.length * 50}" height="50">${rects}</svg>`;
              filename = 'palette.svg';
              mimeType = 'image/svg+xml';
              break;
      }

      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      setIsExportMenuOpen(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.[0]) {
          processImage(e.target.files[0]);
      }
  };

  return (
    <div className="w-full min-h-screen text-[var(--text-main)] font-sans flex justify-center items-start md:items-center p-4 animate-fade-in-up overflow-y-auto">
        
        <div className="bg-[var(--bg-card)] rounded-3xl shadow-2xl p-6 md:p-8 flex flex-col md:flex-row gap-8 w-full max-w-6xl border border-white/5 relative overflow-visible mt-20 md:mt-0 mb-20 md:mb-0">
            
            {/* Left Column: Controls */}
            <div className="w-full md:w-1/3 flex flex-col space-y-8 z-20 order-2 md:order-1">
                <div className="space-y-8">
                    {/* Range Slider */}
                    <div className="bg-[var(--bg-input)] p-5 rounded-2xl border border-white/5">
                        <div className="flex justify-between items-center mb-4">
                             <label className="block text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest">Picked palettes</label>
                             <span className="text-sm font-bold text-[var(--text-main)]">{colorCount}</span>
                        </div>
                        <div className="relative w-full flex items-center group">
                            <input 
                                type="range" 
                                min="2" 
                                max="10" 
                                value={colorCount}
                                onChange={(e) => setColorCount(parseInt(e.target.value))}
                                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--light-blue)]"
                            />
                        </div>
                    </div>

                    {/* Palette Preview (Enhanced Hover) */}
                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <label className="block text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest">Palette</label>
                            <div className="flex items-center gap-1">
                                <button 
                                    onClick={() => setColorCount(Math.min(10, colorCount + 1))}
                                    className="w-7 h-7 flex items-center justify-center bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                                >
                                    <Plus size={14} />
                                </button>
                                <button 
                                    onClick={() => setColorCount(Math.max(2, colorCount - 1))}
                                    className="w-7 h-7 flex items-center justify-center bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                                >
                                    <Minus size={14} />
                                </button>
                            </div>
                        </div>
                        
                        <div className="flex h-24 rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl bg-[#050505] p-1 gap-[2px]">
                            {isProcessing ? (
                                <div className="w-full h-full flex items-center justify-center text-white/40 text-sm animate-pulse">
                                    Extracting...
                                </div>
                            ) : (
                                currentDisplayPoints.map((point, i) => (
                                    <div 
                                        key={i} 
                                        className="relative h-full flex-1 rounded-xl hover:flex-[2] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer group flex flex-col justify-end items-center pb-3 overflow-hidden"
                                        style={{ backgroundColor: point.color }}
                                        onClick={() => handleCopyColor(point.color)}
                                    >
                                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                                            {copiedColor === point.color ? (
                                                <div className="bg-black/50 p-2 rounded-full backdrop-blur-md animate-in zoom-in duration-200">
                                                    <Check size={20} className="text-green-400" strokeWidth={3} />
                                                </div>
                                            ) : (
                                                <Copy size={24} className="text-white drop-shadow-lg opacity-80 scale-90 group-hover:scale-100 transition-transform" />
                                            )}
                                        </div>
                                        
                                        <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 hidden sm:block">
                                            <span className="px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[10px] font-mono text-white font-bold tracking-widest shadow-lg border border-white/10 uppercase">
                                                {point.color}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex-grow"></div> 

                {/* Action Buttons */}
                <div className="space-y-4">
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*" 
                        onChange={handleFileChange} 
                    />
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full bg-transparent hover:bg-white/5 text-[var(--text-main)] font-bold py-4 px-4 rounded-xl flex items-center justify-center space-x-2 transition-colors border border-white/10 hover:border-white/20"
                    >
                        <span>Browse image</span>
                        <ImageIcon size={20} className="opacity-70" />
                    </button>
                    
                    <div className="relative" ref={exportMenuRef}>
                        <div className="flex w-full shadow-lg rounded-xl overflow-hidden ring-1 ring-white/10">
                            <button 
                                onClick={() => handleExport('save')}
                                className="flex-grow bg-[var(--mid-blue)] hover:bg-[var(--mid-blue)]/90 text-white font-bold py-4 px-4 transition-colors text-center border-r border-black/10"
                            >
                                Export palette
                            </button>
                            <button 
                                onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                                className="bg-[var(--mid-blue)] hover:bg-[var(--mid-blue)]/90 text-white px-4 py-4 transition-colors flex items-center justify-center"
                            >
                                <ChevronDown size={20} className={`transition-transform duration-200 ${isExportMenuOpen ? 'rotate-180' : ''}`} />
                            </button>
                        </div>
                        
                        {isExportMenuOpen && (
                            <div className="absolute bottom-full left-0 right-0 mb-3 bg-[#121212] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden animate-fade-in-up z-50 ring-1 ring-white/5 backdrop-blur-xl p-1.5">
                                <button onClick={() => handleExport('save')} className="w-full px-4 py-3 text-left text-sm text-white/80 hover:bg-white/5 hover:text-white flex items-center gap-3 rounded-xl transition-colors font-medium mb-1">
                                    <Save size={16} className="text-blue-400" /> Save to Collection
                                </button>
                                <button onClick={() => handleExport('css')} className="w-full px-4 py-3 text-left text-sm text-white/80 hover:bg-white/5 hover:text-white flex items-center gap-3 rounded-xl transition-colors font-medium">
                                    <FileCode size={16} className="text-green-400" /> Export as CSS
                                </button>
                                <button onClick={() => handleExport('scss')} className="w-full px-4 py-3 text-left text-sm text-white/80 hover:bg-white/5 hover:text-white flex items-center gap-3 rounded-xl transition-colors font-medium">
                                    <Code size={16} className="text-pink-400" /> Export as SCSS
                                </button>
                                <button onClick={() => handleExport('json')} className="w-full px-4 py-3 text-left text-sm text-white/80 hover:bg-white/5 hover:text-white flex items-center gap-3 rounded-xl transition-colors font-medium">
                                    <FileJson size={16} className="text-yellow-400" /> Export as JSON
                                </button>
                                <button onClick={() => handleExport('tailwind')} className="w-full px-4 py-3 text-left text-sm text-white/80 hover:bg-white/5 hover:text-white flex items-center gap-3 rounded-xl transition-colors font-medium">
                                    <FileType size={16} className="text-cyan-400" /> Export as Tailwind
                                </button>
                                <button onClick={() => handleExport('svg')} className="w-full px-4 py-3 text-left text-sm text-white/80 hover:bg-white/5 hover:text-white flex items-center gap-3 rounded-xl transition-colors font-medium">
                                    <ImageIcon size={16} className="text-purple-400" /> Export as SVG
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Right Column: Image Preview */}
            <div className="w-full md:w-2/3 z-10 flex flex-col justify-center order-1 md:order-2">
                <div 
                    ref={containerRef}
                    className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden bg-[#050505] border border-white/5 shadow-2xl group touch-none select-none"
                >
                    <div 
                        ref={contentRef}
                        className="w-full h-full relative"
                    >
                        <canvas ref={hiddenCanvasRef} className="hidden" />
                        <img 
                            ref={imgRef}
                            src={image || placeholderImage} 
                            onLoad={onImageLoad}
                            alt="Preview" 
                            crossOrigin="anonymous"
                            className={`w-full h-full object-cover transition-opacity duration-300 pointer-events-none select-none ${isProcessing ? 'opacity-50 blur-sm' : 'opacity-100'}`}
                            draggable={false}
                        />
                        
                        {/* Processing Overlay */}
                        {isProcessing && (
                             <div className="absolute inset-0 flex items-center justify-center">
                                 <div className="w-12 h-12 border-4 border-white/20 border-t-[var(--light-blue)] rounded-full animate-spin"></div>
                             </div>
                        )}
                        
                        {/* Color Markers */}
                        {!isProcessing && currentDisplayPoints.map((point, i) => (
                            <div 
                                key={i}
                                onPointerDown={(e) => handlePointerDownMarker(i, e)}
                                className={`
                                    absolute w-10 h-10 md:w-12 md:h-12 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.5)] 
                                    transform -translate-x-1/2 -translate-y-1/2 cursor-grab active:cursor-grabbing z-20
                                    transition-transform duration-300 cubic-bezier(0.34, 1.56, 0.64, 1) hover:scale-110
                                    flex items-center justify-center
                                    ${draggingIndex === i ? 'scale-125 z-50 cursor-grabbing' : ''}
                                `}
                                style={{ 
                                    left: `${point.x * 100}%`, 
                                    top: `${point.y * 100}%`,
                                    backgroundColor: point.color,
                                    transform: `translate(-50%, -50%) ${draggingIndex === i ? 'scale(1.25)' : ''}`,
                                    border: `3px solid white`
                                }}
                                title={point.color}
                            >
                                {/* Outer Ring for contrast */}
                                <div className="absolute inset-0 rounded-full border border-black/10"></div>
                                {/* Inner Ring for depth */}
                                <div className="absolute -inset-[1px] rounded-full border border-black/5 opacity-50"></div>
                            </div>
                        ))}
                    </div>

                    <div className="absolute bottom-4 right-4 text-white/80 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60 transition-colors cursor-help group/info z-10">
                        <Info size={20} className="drop-shadow-md" />
                        <div className="absolute bottom-full right-0 mb-2 w-48 p-3 bg-black/90 text-xs text-white rounded-xl opacity-0 group-hover/info:opacity-100 transition-opacity pointer-events-none">
                            Drag markers to adjust sampling points.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};
