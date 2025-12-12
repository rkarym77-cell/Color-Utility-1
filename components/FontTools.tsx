
import React, { useState, useRef } from 'react';
import { Type, Copy, Check, AlignLeft, AlignCenter, AlignRight, Sparkles, BookOpen, Upload, Trash2 } from 'lucide-react';

export const FontTools: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tester' | 'fancy' | 'pairings'>('tester');
  
  // Tester State
  const [inputText, setInputText] = useState('ChromaVerse Design');
  const [fontSize, setFontSize] = useState(48);
  const [fontWeight, setFontWeight] = useState(400);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1.2);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('left');
  const [selectedFont, setSelectedFont] = useState('Inter');
  
  // Custom Font State
  const [customFont, setCustomFont] = useState<{ name: string; fileName: string } | null>(null);
  const fontInputRef = useRef<HTMLInputElement>(null);
  
  const [copied, setCopied] = useState<string | null>(null);

  const systemFonts = [
    { name: "Inter", family: "'Inter', sans-serif" },
    { name: "System Sans", family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" },
    { name: "Serif Elegant", family: "Georgia, 'Times New Roman', Times, serif" },
    { name: "Monospace Code", family: "'Courier New', Courier, monospace" },
    { name: "Modern Display", family: "'Space Grotesk', sans-serif" },
    { name: "Verdana", family: "Verdana, Geneva, Tahoma, sans-serif" },
    { name: "Impact", family: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif" }
  ];

  const fancyGenerators = [
    { name: "Double Struck", transform: (t: string) => t.replace(/[a-zA-Z]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + (c >= 'a' ? 120120 : 120068))) },
    { name: "Script", transform: (t: string) => t.replace(/[a-zA-Z]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + (c >= 'a' ? 119992 : 119940))) },
    { name: "Fraktur", transform: (t: string) => t.replace(/[a-zA-Z]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + (c >= 'a' ? 120172 : 120120))) },
    { name: "Monospace", transform: (t: string) => t.replace(/[a-zA-Z]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + (c >= 'a' ? 120380 : 120328))) },
    { name: "Bold", transform: (t: string) => t.replace(/[a-zA-Z]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + (c >= 'a' ? 119784 : 119732))) },
    { name: "Italic", transform: (t: string) => t.replace(/[a-zA-Z]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + (c >= 'a' ? 119836 : 119784))) },
    { name: "Wide", transform: (t: string) => t.replace(/[!-~]/g, (c) => String.fromCodePoint(c.charCodeAt(0) + 0xFEE0)) },
  ];

  const pairings = [
      { title: "Modern Clean", head: "Inter", body: "Inter", headStyle: "font-sans font-black", bodyStyle: "font-sans font-light" },
      { title: "Editorial", head: "Georgia", body: "Arial", headStyle: "font-serif italic", bodyStyle: "font-sans" },
      { title: "Tech Doc", head: "Space Grotesk", body: "Courier New", headStyle: "font-display font-bold", bodyStyle: "font-mono" },
      { title: "Classic Web", head: "Verdana", body: "Georgia", headStyle: "font-sans font-bold", bodyStyle: "font-serif" },
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 1500);
  };

  const handleFontUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      try {
          // Use FontFace API
          const buffer = await file.arrayBuffer();
          const fontName = `CustomFont_${Date.now()}`;
          const font = new FontFace(fontName, buffer);
          
          await font.load();
          document.fonts.add(font);

          setCustomFont({ name: fontName, fileName: file.name });
          setSelectedFont(fontName);
      } catch (err) {
          console.error("Failed to load font:", err);
          alert("Could not load the font file. Please ensure it is a valid TTF, OTF, or WOFF file.");
      }
  };

  const getActiveFontFamily = () => {
      if (customFont && selectedFont === customFont.name) {
          return customFont.name;
      }
      return systemFonts.find(f => f.name === selectedFont)?.family;
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
       <div className="w-full max-w-6xl mx-auto">
         <div className="flex items-center justify-end mb-8 overflow-x-auto">
            <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                {[
                    { id: 'tester', icon: Type, label: 'Type Tester' },
                    { id: 'pairings', icon: BookOpen, label: 'Pairings' },
                    { id: 'fancy', icon: Sparkles, label: 'Fancy Text' },
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-[var(--mid-blue)] text-white shadow-lg' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    >
                        <tab.icon size={16} /> <span className="inline">{tab.label}</span>
                    </button>
                ))}
            </div>
         </div>

         {activeTab === 'tester' && (
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                 {/* Controls */}
                 <div className="lg:col-span-3 glass-card p-6 h-fit space-y-8">
                     
                     {/* Upload Custom Font */}
                     <div>
                         <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 block">Custom Font</label>
                         <input 
                            type="file" 
                            ref={fontInputRef}
                            className="hidden" 
                            accept=".ttf,.otf,.woff,.woff2"
                            onChange={handleFontUpload}
                         />
                         
                         {customFont ? (
                             <div 
                                onClick={() => setSelectedFont(customFont.name)}
                                className={`w-full px-3 py-3 rounded-lg border flex items-center justify-between group cursor-pointer transition-all ${selectedFont === customFont.name ? 'bg-[var(--mid-blue)]/20 border-[var(--mid-blue)]/50' : 'bg-white/5 border-white/10 hover:border-white/30'}`}
                             >
                                 <div className="flex flex-col overflow-hidden">
                                     <span className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${selectedFont === customFont.name ? 'text-[var(--light-blue)]' : 'text-white/40'}`}>Uploaded</span>
                                     <span className="text-sm font-medium text-white truncate max-w-[140px]" title={customFont.fileName}>{customFont.fileName}</span>
                                 </div>
                                 <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setCustomFont(null);
                                        setSelectedFont('Inter');
                                        if (fontInputRef.current) fontInputRef.current.value = '';
                                    }}
                                    className="p-1.5 hover:bg-white/10 rounded-md transition-colors"
                                 >
                                     <Trash2 size={14} className="text-white/60 hover:text-red-400" />
                                 </button>
                             </div>
                         ) : (
                            <button 
                                onClick={() => fontInputRef.current?.click()}
                                className="w-full py-3 rounded-lg border border-dashed border-white/20 hover:border-[var(--light-blue)] hover:bg-white/5 transition-all text-sm text-white/60 hover:text-white flex items-center justify-center gap-2"
                            >
                                <Upload size={16} /> Upload Font (TTF/OTF)
                            </button>
                         )}
                     </div>

                     <div className="h-px bg-white/10"></div>

                     <div>
                         <label className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 block">System Fonts</label>
                         <div className="space-y-1">
                             {systemFonts.map(f => (
                                 <button
                                    key={f.name}
                                    onClick={() => setSelectedFont(f.name)}
                                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex justify-between ${selectedFont === f.name ? 'bg-white/10 text-white border border-white/10' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
                                 >
                                     <span>{f.name}</span>
                                     {selectedFont === f.name && <Check size={14} className="text-[var(--light-blue)]" />}
                                 </button>
                             ))}
                         </div>
                     </div>

                     <div className="h-px bg-white/10"></div>

                     <div className="space-y-6">
                         <div>
                             <div className="flex justify-between mb-2 text-xs text-white/60">
                                 <span>Size</span>
                                 <span>{fontSize}px</span>
                             </div>
                             <input type="range" min="12" max="128" value={fontSize} onChange={e => setFontSize(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                         </div>
                         <div>
                             <div className="flex justify-between mb-2 text-xs text-white/60">
                                 <span>Weight</span>
                                 <span>{fontWeight}</span>
                             </div>
                             <input type="range" min="100" max="900" step="100" value={fontWeight} onChange={e => setFontWeight(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                         </div>
                         <div>
                             <div className="flex justify-between mb-2 text-xs text-white/60">
                                 <span>Line Height</span>
                                 <span>{lineHeight}</span>
                             </div>
                             <input type="range" min="0.8" max="2.5" step="0.1" value={lineHeight} onChange={e => setLineHeight(parseFloat(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                         </div>
                         <div>
                             <div className="flex justify-between mb-2 text-xs text-white/60">
                                 <span>Letter Spacing</span>
                                 <span>{letterSpacing}px</span>
                             </div>
                             <input type="range" min="-5" max="20" value={letterSpacing} onChange={e => setLetterSpacing(parseInt(e.target.value))} className="w-full h-1.5 bg-white/10 rounded appearance-none cursor-pointer accent-[var(--light-blue)]" />
                         </div>
                     </div>
                 </div>

                 {/* Preview */}
                 <div className="lg:col-span-9 flex flex-col gap-6">
                     <div className="glass-card p-4 flex flex-col md:flex-row items-stretch md:items-center gap-4">
                         <input 
                            type="text" 
                            value={inputText} 
                            onChange={e => setInputText(e.target.value)}
                            className="flex-1 bg-transparent text-white text-lg focus:outline-none placeholder-white/20"
                            placeholder="Type to preview..."
                         />
                         <div className="hidden md:block h-8 w-px bg-white/10"></div>
                         <div className="flex gap-1 justify-end">
                             {[
                                 { icon: AlignLeft, val: 'left' },
                                 { icon: AlignCenter, val: 'center' },
                                 { icon: AlignRight, val: 'right' }
                             ].map(opt => (
                                 <button 
                                    key={opt.val}
                                    onClick={() => setTextAlign(opt.val as any)}
                                    className={`p-2 rounded transition-colors ${textAlign === opt.val ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white'}`}
                                 >
                                     <opt.icon size={18} />
                                 </button>
                             ))}
                         </div>
                     </div>

                     <div className="glass-card flex-1 min-h-[400px] md:min-h-[500px] flex items-center justify-center p-8 overflow-hidden relative bg-[#050505]">
                         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent opacity-50"></div>
                         
                         <p 
                            style={{
                                fontFamily: getActiveFontFamily(),
                                fontSize: `${fontSize}px`,
                                fontWeight: fontWeight,
                                lineHeight: lineHeight,
                                letterSpacing: `${letterSpacing}px`,
                                textAlign: textAlign,
                                color: 'white',
                                transition: 'all 0.2s ease',
                                maxWidth: '100%',
                                overflowWrap: 'break-word'
                            }}
                            className="w-full max-w-4xl"
                         >
                            {inputText || "The quick brown fox jumps over the lazy dog."}
                         </p>
                         
                         <div className="absolute bottom-4 right-4 text-[10px] text-white/30 font-mono bg-black/40 px-2 py-1 rounded">
                             {fontSize}px / {fontWeight} / {selectedFont === customFont?.name ? customFont?.fileName : selectedFont}
                         </div>
                     </div>
                 </div>
             </div>
         )}

         {activeTab === 'fancy' && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 <div className="col-span-full glass-card p-6 mb-4">
                     <input 
                        type="text" 
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                        className="w-full bg-transparent text-white text-3xl font-bold focus:outline-none placeholder-white/20 text-center"
                        placeholder="Type text here..."
                     />
                 </div>
                 {fancyGenerators.map((gen) => {
                     const result = gen.transform(inputText || "ChromaVerse");
                     return (
                         <div key={gen.name} className="glass-card p-6 group hover:border-[var(--mid-blue)]/50 transition-all cursor-pointer" onClick={() => handleCopy(result)}>
                             <div className="flex justify-between items-start mb-4">
                                 <div className="text-xs text-white/40 uppercase tracking-widest">{gen.name}</div>
                                 <div className="text-xs text-[var(--light-blue)] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                                     {copied === result ? <Check size={12} /> : <Copy size={12} />} {copied === result ? 'Copied' : 'Click to Copy'}
                                 </div>
                             </div>
                             <div className="text-2xl text-white break-words">{result}</div>
                         </div>
                     );
                 })}
             </div>
         )}

         {activeTab === 'pairings' && (
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 {pairings.map((pair, idx) => (
                     <div key={idx} className="glass-card p-8 group hover:bg-white/5 transition-all">
                         <div className="flex items-center justify-between mb-6 border-b border-white/5 pb-4">
                             <h3 className="text-lg font-bold text-white">{pair.title}</h3>
                             <div className="flex gap-2 text-xs text-white/40 font-mono">
                                 <span className="bg-white/5 px-2 py-1 rounded">{pair.head}</span>
                                 <span>+</span>
                                 <span className="bg-white/5 px-2 py-1 rounded">{pair.body}</span>
                             </div>
                         </div>
                         <div className="space-y-4">
                             <h1 className={`text-4xl text-white ${pair.headStyle}`}>
                                 Timeless Design
                             </h1>
                             <p className={`text-lg text-white/70 leading-relaxed ${pair.bodyStyle}`}>
                                 Good typography is invisible. It allows the reader to focus on the content, not the formatting. 
                                 Choose fonts that complement each other to create hierarchy and harmony.
                             </p>
                             <button className={`mt-4 px-6 py-3 bg-white text-black text-sm uppercase tracking-wider ${pair.headStyle.includes('sans') ? 'rounded-full' : 'rounded-sm'}`}>
                                 Read More
                             </button>
                         </div>
                     </div>
                 ))}
             </div>
         )}
       </div>
    </div>
  );
};
