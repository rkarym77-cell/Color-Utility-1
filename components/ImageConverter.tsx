import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, RefreshCcw, ArrowRight, Sliders } from 'lucide-react';

export const ImageConverter: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState({ w: 0, h: 0, size: 0 });
  const [format, setFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/png');
  const [quality, setQuality] = useState(0.9);
  const [resizePercent, setResizePercent] = useState(100);
  const [outputSize, setOutputSize] = useState({ w: 0, h: 0 });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleFile = (file: File) => {
    setOriginalSize(prev => ({ ...prev, size: file.size }));
    const reader = new FileReader();
    reader.onload = (e) => {
        setImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const onImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      setOriginalSize(prev => ({ ...prev, w: img.naturalWidth, h: img.naturalHeight }));
      updateOutputSize(img.naturalWidth, img.naturalHeight, resizePercent);
  };

  const updateOutputSize = (w: number, h: number, pct: number) => {
      setOutputSize({
          w: Math.round(w * (pct / 100)),
          h: Math.round(h * (pct / 100))
      });
  };

  const handleResizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseInt(e.target.value);
      setResizePercent(val);
      updateOutputSize(originalSize.w, originalSize.h, val);
  };

  const convertAndDownload = () => {
      if (!imgRef.current) return;
      const canvas = document.createElement('canvas');
      canvas.width = outputSize.w;
      canvas.height = outputSize.h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      // High quality scaling
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imgRef.current, 0, 0, outputSize.w, outputSize.h);
      
      const ext = format.split('/')[1];
      const url = canvas.toDataURL(format, quality);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `converted-${resizePercent}%-${Date.now()}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
  };

  const formatBytes = (bytes: number) => {
      if (bytes === 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
       <div className="w-full max-w-6xl mx-auto">
         <div className="glass-card p-10 mb-8 flex flex-col items-center justify-center text-center">
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-3">
               <RefreshCcw className="text-[var(--light-blue)]" /> Image Converter & Resizer
            </h1>
            <p className="text-white/60">Optimize, resize, and convert images entirely in your browser.</p>
         </div>

         {!image ? (
            <div className="glass-card p-20 flex flex-col items-center justify-center border-2 border-dashed border-white/10 hover:border-[var(--light-blue)] transition-colors group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Upload size={32} className="text-white/60 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Click to Upload Image</h3>
                <p className="text-white/40 mb-8">JPG, PNG, WEBP supported</p>
                <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
            </div>
         ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Controls */}
                <div className="lg:col-span-4 glass-card p-6 h-fit space-y-8">
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-white flex items-center gap-2"><Sliders size={18}/> Settings</h3>
                            <button onClick={() => setImage(null)} className="text-xs text-red-400 hover:text-red-300">Reset</button>
                        </div>
                        
                        {/* Format */}
                        <div className="mb-6">
                            <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2 block">Output Format</label>
                            <div className="grid grid-cols-3 gap-2">
                                {['png', 'jpeg', 'webp'].map(fmt => (
                                    <button
                                        key={fmt}
                                        onClick={() => setFormat(`image/${fmt}` as any)}
                                        className={`py-2 rounded-lg text-xs font-bold uppercase border transition-all ${format === `image/${fmt}` ? 'bg-[var(--mid-blue)] border-[var(--mid-blue)] text-white' : 'border-white/10 text-white/60 hover:text-white'}`}
                                    >
                                        {fmt}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Resize */}
                        <div className="mb-6">
                            <div className="flex justify-between mb-2">
                                <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Scale</label>
                                <span className="text-xs text-white/60">{resizePercent}%</span>
                            </div>
                            <input 
                                type="range" min="1" max="100" value={resizePercent} 
                                onChange={handleResizeChange}
                                className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]"
                            />
                            <div className="mt-2 flex justify-between text-xs font-mono text-white/40 bg-black/20 p-2 rounded">
                                <span>{originalSize.w} x {originalSize.h}</span>
                                <ArrowRight size={12} />
                                <span className="text-white">{outputSize.w} x {outputSize.h}</span>
                            </div>
                        </div>

                        {/* Quality */}
                        {format !== 'image/png' && (
                            <div className="mb-6">
                                <div className="flex justify-between mb-2">
                                    <label className="text-xs font-bold text-white/40 uppercase tracking-widest">Quality</label>
                                    <span className="text-xs text-white/60">{Math.round(quality * 100)}%</span>
                                </div>
                                <input 
                                    type="range" min="0.1" max="1" step="0.1" value={quality} 
                                    onChange={e => setQuality(parseFloat(e.target.value))}
                                    className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]"
                                />
                            </div>
                        )}

                        <button 
                            onClick={convertAndDownload}
                            className="w-full py-4 rounded-xl bg-[var(--mid-blue)] text-white font-bold shadow-lg hover:shadow-[0_0_20px_rgba(var(--mid-blue),0.4)] transition-all flex items-center justify-center gap-2"
                        >
                            <Download size={18} /> Process & Download
                        </button>
                    </div>
                </div>

                {/* Preview */}
                <div className="lg:col-span-8 glass-card p-8 flex items-center justify-center bg-black/40 min-h-[500px] relative overflow-hidden">
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
                     <img 
                        ref={imgRef} 
                        src={image} 
                        onLoad={onImageLoad}
                        alt="Preview" 
                        className="max-w-full max-h-[600px] object-contain shadow-2xl rounded-lg"
                        style={{
                            imageRendering: resizePercent < 100 ? 'auto' : 'pixelated' // Just for visual clarity on upscaling if we allowed it
                        }}
                     />
                     <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full text-xs text-white/60 font-mono border border-white/10">
                         Original Size: {formatBytes(originalSize.size)}
                     </div>
                </div>
            </div>
         )}
       </div>
    </div>
  );
};