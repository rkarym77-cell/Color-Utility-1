
import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Layout, Grid, Maximize, Settings2, Trash2 } from 'lucide-react';

export const CollageMaker: React.FC = () => {
  const [images, setImages] = useState<string[]>([]);
  const [columns, setColumns] = useState(2);
  const [gap, setGap] = useState(16);
  const [padding, setPadding] = useState(16);
  const [roundness, setRoundness] = useState(8);
  const [aspectRatio, setAspectRatio] = useState(1); // 1 = 1:1, 0.75 = 3:4, 1.33 = 4:3, 1.77 = 16:9
  const [background, setBackground] = useState('#ffffff');
  const [isExporting, setIsExporting] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      images.forEach(url => URL.revokeObjectURL(url));
    };
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
        const newImages: string[] = [];
        Array.from(e.target.files).forEach((file: File) => {
            newImages.push(URL.createObjectURL(file));
        });
        setImages(prev => [...prev, ...newImages]);
    }
  };

  // Helper for cross-browser rounded rects
  const drawRoundedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  const downloadCollage = async () => {
      setIsExporting(true);
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // High res export
      const exportWidth = 2400; 
      const exportHeight = exportWidth / aspectRatio;
      
      canvas.width = exportWidth;
      canvas.height = exportHeight;

      // Fill Background
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, exportWidth, exportHeight);

      // Calculate Grid
      const totalGapWidth = (columns - 1) * (gap * 2); // approximate scaling for gap
      // Standardize grid calculation
      const rows = Math.ceil(images.length / columns);
      
      const loadImg = (src: string): Promise<HTMLImageElement> => {
          return new Promise((resolve) => {
              const img = new Image();
              img.onload = () => resolve(img);
              img.src = src;
          });
      };

      for (let i = 0; i < images.length; i++) {
          const img = await loadImg(images[i]);
          const colIndex = i % columns;
          const rowIndex = Math.floor(i / columns);

          // Scaling factors for high-res export
          const scaleFactor = exportWidth / 800; // Assuming preview is approx 800px wide
          
          const sPadding = padding * scaleFactor;
          const sGap = gap * scaleFactor;
          
          const availWidth = exportWidth - (sPadding * 2);
          const availHeight = exportHeight - (sPadding * 2);
          
          const itemW = (availWidth - ((columns - 1) * sGap)) / columns;
          const itemH = (availHeight - ((rows - 1) * sGap)) / rows;
          
          const x = sPadding + (colIndex * (itemW + sGap));
          const y = sPadding + (rowIndex * (itemH + sGap));

          // Draw rounded rect clip
          ctx.save();
          const radius = roundness * scaleFactor;
          drawRoundedRect(ctx, x, y, itemW, itemH, radius);
          ctx.clip();

          // Draw Image (Cover fit)
          const imgRatio = img.width / img.height;
          const itemRatio = itemW / itemH;
          
          let drawW, drawH, drawX, drawY;
          
          if (imgRatio > itemRatio) {
              drawH = itemH;
              drawW = itemH * imgRatio;
              drawX = x - (drawW - itemW) / 2;
              drawY = y;
          } else {
              drawW = itemW;
              drawH = itemW / imgRatio;
              drawX = x;
              drawY = y - (drawH - itemH) / 2;
          }
          
          ctx.drawImage(img, drawX, drawY, drawW, drawH);
          ctx.restore();
      }

      const url = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `color-utility-collage-${Date.now()}.png`;
      link.href = url;
      link.click();
      
      // No revoke needed for dataURL, but good practice if using toBlob
      setIsExporting(false);
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 animate-fade-in-up flex flex-col items-center">
       <div className="w-full max-w-[1600px]">
         <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
               <Layout className="text-[var(--light-blue)]" /> Collage Studio
            </h1>
            <div className="w-24"></div> {/* Spacer */}
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto min-h-[600px] lg:h-[calc(100vh-160px)]">
            
            {/* Sidebar Controls */}
            <div className="lg:col-span-3 glass-card p-6 flex flex-col gap-8 lg:overflow-y-auto custom-scrollbar h-fit lg:h-full">
                
                {/* Images */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Images</label>
                        <span className="text-xs text-white/60">{images.length} photos</span>
                    </div>
                    <label className="w-full py-4 border-2 border-dashed border-white/20 hover:border-[var(--light-blue)] rounded-xl text-white/60 hover:text-white transition-all flex flex-col items-center justify-center gap-2 cursor-pointer bg-white/5 hover:bg-white/10">
                        <Upload size={24} />
                        <span className="text-sm font-medium">Upload Photos</span>
                        <input type="file" multiple accept="image/*" className="hidden" onChange={handleFile} />
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                        {images.map((src, i) => (
                            <div key={i} className="relative aspect-square rounded-lg overflow-hidden group">
                                <img src={src} className="w-full h-full object-cover" />
                                <button 
                                    onClick={() => {
                                        URL.revokeObjectURL(src); // Cleanup
                                        setImages(prev => prev.filter((_, idx) => idx !== i));
                                    }}
                                    className="absolute inset-0 bg-red-500/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                                >
                                    <Trash2 size={14} className="text-white" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="h-px bg-white/10"></div>

                {/* Layout Settings */}
                <div className="space-y-6">
                    <div className="flex items-center gap-2 mb-2">
                        <Settings2 size={16} className="text-[var(--light-blue)]" />
                        <span className="text-sm font-bold text-white">Layout</span>
                    </div>

                    <div>
                        <div className="flex justify-between mb-2 text-xs text-white/60">
                            <span>Columns</span>
                            <span>{columns}</span>
                        </div>
                        <input type="range" min="1" max="5" value={columns} onChange={e => setColumns(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                    </div>

                    <div>
                        <div className="flex justify-between mb-2 text-xs text-white/60">
                            <span>Gap</span>
                            <span>{gap}px</span>
                        </div>
                        <input type="range" min="0" max="50" value={gap} onChange={e => setGap(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                    </div>

                    <div>
                        <div className="flex justify-between mb-2 text-xs text-white/60">
                            <span>Padding</span>
                            <span>{padding}px</span>
                        </div>
                        <input type="range" min="0" max="100" value={padding} onChange={e => setPadding(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                    </div>

                    <div>
                        <div className="flex justify-between mb-2 text-xs text-white/60">
                            <span>Roundness</span>
                            <span>{roundness}px</span>
                        </div>
                        <input type="range" min="0" max="50" value={roundness} onChange={e => setRoundness(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                    </div>
                </div>

                 <div className="h-px bg-white/10"></div>

                 {/* Canvas Settings */}
                 <div className="space-y-6">
                    <div className="flex items-center gap-2 mb-2">
                        <Maximize size={16} className="text-[var(--light-blue)]" />
                        <span className="text-sm font-bold text-white">Canvas</span>
                    </div>
                    
                    <div>
                        <label className="text-xs text-white/60 block mb-2">Aspect Ratio</label>
                        <div className="grid grid-cols-4 gap-2">
                            {[
                                { label: '1:1', val: 1 },
                                { label: '4:5', val: 0.8 },
                                { label: '3:4', val: 0.75 },
                                { label: '4:3', val: 1.33 },
                                { label: '16:9', val: 1.77 },
                            ].map(ratio => (
                                <button 
                                    key={ratio.label}
                                    onClick={() => setAspectRatio(ratio.val)}
                                    className={`py-2 rounded-lg text-xs font-bold border transition-all ${aspectRatio === ratio.val ? 'bg-[var(--mid-blue)] border-[var(--mid-blue)] text-white' : 'border-white/10 text-white/60 hover:text-white'}`}
                                >
                                    {ratio.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="text-xs text-white/60 block mb-2">Background</label>
                        <div className="flex items-center gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                            <input type="color" value={background} onChange={e => setBackground(e.target.value)} className="w-8 h-8 rounded cursor-pointer bg-transparent border-none" />
                            <input type="text" value={background} onChange={e => setBackground(e.target.value)} className="bg-transparent text-white text-sm font-mono w-full outline-none uppercase" />
                        </div>
                    </div>

                    <button 
                        onClick={downloadCollage}
                        disabled={images.length === 0}
                        className="w-full py-4 rounded-xl bg-[var(--mid-blue)] text-white font-bold shadow-lg hover:shadow-[0_0_20px_rgba(var(--mid-blue),0.4)] transition-all flex items-center justify-center gap-2 mt-4"
                    >
                        {isExporting ? 'Exporting...' : <><Download size={18} /> Export Collage</>}
                    </button>
                 </div>
            </div>

            {/* Preview Area */}
            <div className="lg:col-span-9 glass-card p-8 flex items-center justify-center bg-[#050505] relative overflow-hidden h-full min-h-[500px]">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
                 
                 {/* Live CSS Grid Preview */}
                 <div 
                    className="relative shadow-2xl transition-all duration-300"
                    style={{
                        width: '100%',
                        maxWidth: '800px',
                        aspectRatio: `${aspectRatio}`,
                        backgroundColor: background,
                        padding: `${padding}px`,
                        display: 'grid',
                        gridTemplateColumns: `repeat(${columns}, 1fr)`,
                        gap: `${gap}px`,
                    }}
                 >
                    {images.map((src, i) => (
                        <div key={i} className="relative overflow-hidden" style={{ borderRadius: `${roundness}px` }}>
                            <img src={src} className="w-full h-full object-cover block" />
                        </div>
                    ))}
                    {images.length === 0 && (
                        <div className="col-span-full h-full flex flex-col items-center justify-center text-white/20 border-2 border-dashed border-white/10 rounded-xl">
                            <Grid size={48} className="mb-4 opacity-50" />
                            <p>Upload images to start</p>
                        </div>
                    )}
                 </div>
                 
                 {/* Hidden Canvas for Export */}
                 <canvas ref={canvasRef} className="hidden" />
            </div>
         </div>
       </div>
    </div>
  );
};