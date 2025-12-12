import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Image as ImageIcon } from 'lucide-react';
import { hexToRgb } from '../utils/colorUtils';

export const ImageColorizer: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [darkColor, setDarkColor] = useState('#0f172a');
  const [lightColor, setLightColor] = useState('#38bdf8');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processImage = () => {
    if (!image || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      try {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        const c1 = hexToRgb(darkColor);
        const c2 = hexToRgb(lightColor);
        if(!c1 || !c2) return;

        for (let i = 0; i < data.length; i += 4) {
          // Grayscale luminosity
          const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
          const factor = avg / 255;

          // Map to gradient
          data[i] = c1.r + factor * (c2.r - c1.r);     // R
          data[i + 1] = c1.g + factor * (c2.g - c1.g); // G
          data[i + 2] = c1.b + factor * (c2.b - c1.b); // B
        }
        ctx.putImageData(imageData, 0, 0);
      } catch (e) {
        console.error("Canvas processing error:", e);
      }
    };
    img.src = image;
  };

  useEffect(() => {
    if (image) processImage();
  }, [image, darkColor, lightColor]);

  const handleFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const download = () => {
      if (!canvasRef.current) return;
      try {
        const link = document.createElement('a');
        link.download = 'duotone-image.png';
        link.href = canvasRef.current.toDataURL();
        link.click();
      } catch(e) {
          alert("Cannot download image due to security restrictions on the source image.");
      }
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-6xl mx-auto">
        <div className="glass-card p-10 mb-10 text-center">
             <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <ImageIcon className="text-[var(--light-blue)]" /> Image Colorizer (Duotone)
            </h1>
            <p className="text-white/60">Apply professional duotone gradients to your images.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Controls */}
            <div className="glass-card p-8 h-fit space-y-8">
                <div>
                   <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 block">Upload Image</label>
                   <input 
                     type="file" 
                     ref={fileInputRef} 
                     className="hidden" 
                     accept="image/*" 
                     onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                   />
                   <button 
                     onClick={() => fileInputRef.current?.click()}
                     className="w-full py-3 rounded-xl border border-dashed border-white/30 hover:border-white text-white/60 hover:text-white transition-all flex items-center justify-center gap-2"
                   >
                       <Upload size={18} /> Select File
                   </button>
                </div>

                <div>
                   <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 block">Colors</label>
                   <div className="space-y-4">
                       <div>
                           <span className="text-xs text-white/60 mb-1 block">Shadows (Dark)</span>
                           <div className="flex items-center gap-3 bg-white/5 p-2 rounded-lg">
                               <input type="color" value={darkColor} onChange={e => setDarkColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer bg-transparent" />
                               <span className="font-mono text-white text-sm">{darkColor}</span>
                           </div>
                       </div>
                       <div>
                           <span className="text-xs text-white/60 mb-1 block">Highlights (Light)</span>
                           <div className="flex items-center gap-3 bg-white/5 p-2 rounded-lg">
                               <input type="color" value={lightColor} onChange={e => setLightColor(e.target.value)} className="w-8 h-8 rounded cursor-pointer bg-transparent" />
                               <span className="font-mono text-white text-sm">{lightColor}</span>
                           </div>
                       </div>
                   </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                    <button 
                        onClick={download}
                        disabled={!image}
                        className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                            image ? 'bg-[var(--mid-blue)] text-white hover:scale-105 shadow-lg' : 'bg-white/5 text-white/20 cursor-not-allowed'
                        }`}
                    >
                        <Download size={18} /> Download Image
                    </button>
                </div>
            </div>

            {/* Preview */}
            <div className="lg:col-span-2 glass-card p-4 min-h-[400px] flex items-center justify-center bg-black/40">
                {image ? (
                    <canvas ref={canvasRef} className="max-w-full max-h-[600px] rounded-lg shadow-2xl" />
                ) : (
                    <div className="text-white/20 text-center">
                        <ImageIcon size={48} className="mx-auto mb-4 opacity-50" />
                        <p>No image uploaded</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};