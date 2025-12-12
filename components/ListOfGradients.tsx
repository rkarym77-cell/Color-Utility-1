
import React, { useState } from 'react';
import { Copy, Check, Layers, Code, Sparkles } from 'lucide-react';

export const ListOfGradients: React.FC = () => {
  const [copied, setCopied] = useState<string | null>(null);

  const gradients = [
    { name: "Hyper", class: "bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500", css: "linear-gradient(to right, #ec4899, #ef4444, #eab308)" },
    { name: "Oceanic", class: "bg-gradient-to-r from-green-300 via-blue-500 to-purple-600", css: "linear-gradient(to right, #86efac, #3b82f6, #9333ea)" },
    { name: "Cotton Candy", class: "bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-400", css: "linear-gradient(to right, #f9a8d4, #d8b4fe, #818cf8)" },
    { name: "Gotham", class: "bg-gradient-to-r from-gray-700 via-gray-900 to-black", css: "linear-gradient(to right, #374151, #111827, #000000)" },
    { name: "Sunset", class: "bg-gradient-to-r from-indigo-200 via-red-200 to-yellow-100", css: "linear-gradient(to right, #c7d2fe, #fecaca, #fef9c3)" },
    { name: "Mojito", class: "bg-gradient-to-r from-emerald-500 to-lime-600", css: "linear-gradient(to right, #10b981, #65a30d)" },
    { name: "Flickr", class: "bg-gradient-to-r from-pink-500 to-violet-600", css: "linear-gradient(to right, #ec4899, #7c3aed)" },
    { name: "Messenger", class: "bg-gradient-to-r from-sky-400 to-blue-500", css: "linear-gradient(to right, #38bdf8, #3b82f6)" },
    { name: "Aurora", class: "bg-gradient-to-t from-blue-400 via-purple-400 to-pink-400", css: "linear-gradient(to top, #60a5fa, #c084fc, #f472b6)" },
    { name: "Midnight", class: "bg-gradient-to-b from-slate-900 to-slate-700", css: "linear-gradient(to bottom, #0f172a, #334155)" },
    { name: "Borealis", class: "bg-gradient-to-r from-green-300 to-purple-400", css: "linear-gradient(to right, #86efac, #c084fc)" },
    { name: "Sublime", class: "bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500", css: "linear-gradient(to right, #fb7185, #d946ef, #6366f1)" },
    { name: "Witching Hour", class: "bg-gradient-to-r from-blue-800 via-indigo-900 to-black", css: "linear-gradient(to right, #1e40af, #312e81, #000000)" },
    { name: "Lush", class: "bg-gradient-to-r from-emerald-400 to-cyan-400", css: "linear-gradient(to right, #34d399, #22d3ee)" },
    { name: "Peach", class: "bg-gradient-to-r from-orange-200 to-rose-200", css: "linear-gradient(to right, #fed7aa, #fecdd3)" },
  ];

  const handleCopy = (css: string, name: string) => {
    navigator.clipboard.writeText(`background: ${css};`);
    setCopied(name);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
       <div className="w-full max-w-7xl mx-auto">
         {/* Header */}
         <div className="glass-card p-10 mb-10 relative overflow-hidden flex flex-col md:flex-row items-end justify-between gap-6">
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 blur-[100px] rounded-full pointer-events-none"></div>
            
            <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-white/60 mb-3">
                     <Layers size={12} className="text-[var(--light-blue)]" /> Inspiration
                </div>
                <h1 className="text-4xl font-bold text-white mb-2 font-display">Trending Gradients</h1>
                <p className="text-white/60 max-w-lg text-lg">
                    A curated collection of beautiful, modern web gradients ready to copy-paste.
                </p>
            </div>
            
            <div className="relative z-10 flex gap-2">
                 <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold text-white/40 uppercase tracking-widest">
                     {gradients.length} items
                 </div>
            </div>
         </div>

         {/* Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
             {gradients.map((g) => (
                 <div key={g.name} className="glass-card p-0 overflow-hidden group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-white/5 hover:border-[var(--light-blue)]/30">
                     <div className={`h-48 w-full ${g.class} relative`}>
                         <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                             <button 
                                onClick={() => handleCopy(g.css, g.name)}
                                className="px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm hover:bg-white/20 transition-all flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-xl"
                             >
                                {copied === g.name ? <Check size={16} className="text-green-400" /> : <Code size={16} />}
                                {copied === g.name ? 'Copied!' : 'Copy CSS'}
                             </button>
                         </div>
                     </div>
                     
                     <div className="p-5 flex items-center justify-between bg-black/20">
                         <div>
                             <h3 className="text-white font-bold text-lg group-hover:text-[var(--light-blue)] transition-colors">{g.name}</h3>
                             <p className="text-[10px] font-mono text-white/30 truncate max-w-[200px] mt-1">{g.css}</p>
                         </div>
                         <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/20 group-hover:text-white transition-colors">
                             <Sparkles size={14} />
                         </div>
                     </div>
                 </div>
             ))}
         </div>
       </div>
    </div>
  );
};
