import React, { useState } from 'react';
import { Palette, Copy } from 'lucide-react';

export const StarterKits: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'SaaS', 'Dark Mode', 'Nature', 'Corporate', 'Retro', 'Pastel'];

  const kits = [
    { name: "Modern SaaS", category: "SaaS", colors: ["#0F172A", "#334155", "#475569", "#3B82F6", "#60A5FA"] },
    { name: "Dashboard Dark", category: "Dark Mode", colors: ["#0B0B0F", "#1A1A23", "#272732", "#7B61FF", "#00C2FF"] },
    { name: "Forest Vibes", category: "Nature", colors: ["#2C5F2D", "#97BC62", "#2C3E50", "#EAECEE", "#F4F6F7"] },
    { name: "Executive Suite", category: "Corporate", colors: ["#1C2833", "#273746", "#85929E", "#D5D8DC", "#FDFEFE"] },
    { name: "Neon Synth", category: "Retro", colors: ["#21006F", "#8800C9", "#FF005E", "#00F0FF", "#FBFF00"] },
    { name: "Soft Marshmallow", category: "Pastel", colors: ["#FFD1DC", "#FFECD9", "#E0F9B5", "#AEEEEE", "#E6E6FA"] },
    { name: "Fintech Trust", category: "SaaS", colors: ["#0047AB", "#002366", "#4169E1", "#F0F8FF", "#FFFFFF"] },
    { name: "Midnight Code", category: "Dark Mode", colors: ["#0D1117", "#161B22", "#21262D", "#58A6FF", "#8B949E"] },
    { name: "Sunset Drive", category: "Retro", colors: ["#2D1B2E", "#B0305C", "#EB564E", "#F6A42E", "#F9D56E"] },
  ];

  const filteredKits = filter === 'All' ? kits : kits.filter(k => k.category === filter);

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-6xl mx-auto">
        <div className="glass-card p-10 mb-10 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <Palette className="text-[var(--light-blue)]" /> Starter Kits
            </h1>
            <p className="text-white/60">Curated, industry-standard color palettes to jumpstart your design.</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? 'bg-[var(--mid-blue)] text-white shadow-[0_0_15px_var(--mid-blue)]' 
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredKits.map((kit, i) => (
            <div key={i} className="glass-card p-6 group hover:-translate-y-1 transition-transform duration-300">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-white text-lg">{kit.name}</h3>
                <span className="text-xs px-2 py-1 rounded bg-white/10 text-white/60">{kit.category}</span>
              </div>
              
              <div className="h-32 rounded-xl flex overflow-hidden mb-4 ring-1 ring-white/10">
                {kit.colors.map((c, idx) => (
                  <div 
                    key={idx} 
                    className="flex-1 relative group/color cursor-pointer transition-all hover:flex-[2]"
                    style={{ background: c }}
                    onClick={() => navigator.clipboard.writeText(c)}
                  >
                     <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/color:opacity-100 flex items-center justify-center transition-opacity">
                       <Copy size={16} className="text-white" />
                     </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-2">
                 <div className="flex gap-1">
                   {kit.colors.map((c, idx) => (
                     <div key={idx} className="w-4 h-4 rounded-full border border-white/10" style={{background: c}}></div>
                   ))}
                 </div>
                 <button 
                  onClick={() => navigator.clipboard.writeText(JSON.stringify(kit.colors))}
                  className="text-xs text-[var(--light-blue)] hover:text-white transition-colors"
                 >
                   Copy JSON
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};