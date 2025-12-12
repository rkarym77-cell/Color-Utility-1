
import React, { useState, useRef, useEffect } from 'react';
import { Palette } from '../types';
import { Trash2, FolderHeart, Download, Search, Heart, Eye, MoreVertical, X } from 'lucide-react';
import { hexToRgb, hexToHsv, rgbToHsl, rgbToCmyk, rgbToLab, getColorName } from '../utils/colorUtils';

interface CollectionsProps {
  savedPalettes: Palette[];
  onDelete: (id: string) => void;
}

export const Collections: React.FC<CollectionsProps> = ({ savedPalettes, onDelete }) => {
  const [search, setSearch] = useState('');
  const [selectedInfoPalette, setSelectedInfoPalette] = useState<Palette | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
  const menuRef = useRef<HTMLDivElement>(null);

  const filtered = savedPalettes.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.colors.some(c => c.toLowerCase().includes(search.toLowerCase()))
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMenuOpen = (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      e.preventDefault();
      const rect = e.currentTarget.getBoundingClientRect();
      const menuWidth = 192; // w-48 = 12rem = 192px
      const gap = 8;

      // Professional Positioning:
      // Align Right Edge of Menu to Right Edge of Button
      let x = rect.right - menuWidth;
      let y = rect.bottom + gap;

      // Screen edge safety
      if (x < 10) x = rect.left;
      
      // Bottom edge safety
      if (y + 200 > window.innerHeight) {
          y = rect.top - 200 - gap;
      }

      setMenuPosition({ x, y });
      setActiveMenuId(id);
  };

  const exportCollection = () => {
    const data = JSON.stringify(savedPalettes, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'color-utility-collection.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Reused Modal Logic (simplified for Collections)
  const QuickInfoModal = () => {
      if (!selectedInfoPalette) return null;
      return (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={() => setSelectedInfoPalette(null)}>
              <div className="bg-[#121212] border border-white/10 rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
                  <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#1a1a1a]">
                      <h2 className="text-2xl font-bold text-white font-display">{selectedInfoPalette.name}</h2>
                      <button onClick={() => setSelectedInfoPalette(null)} className="p-2 hover:bg-white/10 rounded-full text-white transition-colors"><X size={20} /></button>
                  </div>
                  <div className="overflow-x-auto p-6 bg-[#0a0a0a]">
                      <table className="w-full text-left border-collapse">
                          <thead>
                              <tr className="border-b border-white/10">
                                  <th className="p-4 text-xs font-bold text-white/40 uppercase">Swatch</th>
                                  <th className="p-4 text-xs font-bold text-white/40 uppercase">Name</th>
                                  <th className="p-4 text-xs font-bold text-white/40 uppercase">HEX</th>
                                  <th className="p-4 text-xs font-bold text-white/40 uppercase">RGB</th>
                              </tr>
                          </thead>
                          <tbody>
                              {selectedInfoPalette.colors.map((c, i) => (
                                  <tr key={i} className="border-b border-white/5 hover:bg-white/5">
                                      <td className="p-4"><div className="w-10 h-10 rounded-lg shadow-inner border border-white/10" style={{background: c}}></div></td>
                                      <td className="p-4 text-white font-medium">{getColorName(c)}</td>
                                      <td className="p-4 font-mono text-white/80">{c}</td>
                                      <td className="p-4 font-mono text-white/60 text-sm">{hexToRgb(c)?.r}, {hexToRgb(c)?.g}, {hexToRgb(c)?.b}</td>
                                  </tr>
                              ))}
                          </tbody>
                      </table>
                  </div>
              </div>
          </div>
      );
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-7xl mx-auto">
        <div className="glass-card p-10 mb-8 flex flex-col md:flex-row items-end justify-between gap-6">
            <div>
                <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
                   <FolderHeart className="text-[var(--light-blue)]" /> My Collections
                </h1>
                <p className="text-white/60">Organize and manage your saved palettes.</p>
            </div>
            <div className="flex gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={16} />
                    <input 
                        type="text" 
                        placeholder="Search collection..." 
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="pl-10 pr-4 py-3 bg-black/20 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[var(--mid-blue)]"
                    />
                </div>
                <button onClick={exportCollection} className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white flex items-center gap-2 transition-all">
                    <Download size={18} /> Export All
                </button>
            </div>
        </div>

        {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {filtered.map((palette) => (
                    <div key={palette.id} className="group flex flex-col gap-4">
                        {/* The Palette Strip */}
                        <div className="h-40 w-full flex rounded-[24px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 ring-1 ring-white/5 cursor-pointer transform hover:-translate-y-1 bg-[#0A0A0A]">
                            {palette.colors.map((c, i) => (
                                <div 
                                    key={i} 
                                    className="flex-1 h-full transition-all duration-300 hover:flex-[1.5]" 
                                    style={{background: c}}
                                    onClick={() => navigator.clipboard.writeText(c)}
                                    title={`Copy ${c}`}
                                ></div>
                            ))}
                        </div>
                        
                        {/* Interactive Footer */}
                        <div className="flex items-center justify-between px-2">
                            <div className="flex flex-col">
                                <h3 className="text-lg font-bold text-white leading-tight group-hover:text-[var(--light-blue)] transition-colors cursor-pointer" onClick={() => setSelectedInfoPalette(palette)}>
                                    {palette.name}
                                </h3>
                                <div className="text-xs font-bold text-white/40 mt-1 flex items-center gap-1">
                                    <Heart size={12} className="text-pink-500 fill-pink-500" /> Saved
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button 
                                    onClick={() => setSelectedInfoPalette(palette)}
                                    className="w-8 h-8 rounded-full bg-transparent hover:bg-white/5 flex items-center justify-center text-white/40 hover:text-[var(--light-blue)] transition-colors"
                                    title="View Info"
                                >
                                    <Eye size={18} />
                                </button>
                                <button 
                                    onClick={(e) => handleMenuOpen(e, palette.id!)}
                                    className={`w-8 h-8 rounded-full bg-transparent hover:bg-white/5 flex items-center justify-center transition-colors ${activeMenuId === palette.id ? 'text-white bg-white/10' : 'text-white/40 hover:text-white'}`}
                                >
                                    <MoreVertical size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="glass-card p-20 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                    <FolderHeart size={32} className="text-white/20" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No palettes saved yet</h3>
                <p className="text-white/40 max-w-sm mb-8">Go to the Generator or Image Picker to start creating your collection.</p>
            </div>
        )}

        {/* Dropdown Menu */}
        {activeMenuId && (
            <div 
                ref={menuRef}
                className="fixed z-[150] w-48 bg-[#121212] border border-white/10 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] py-2 animate-in fade-in zoom-in-95 duration-200 ring-1 ring-white/5"
                style={{ top: menuPosition.y, left: menuPosition.x }}
            >
                <button onClick={() => {onDelete(activeMenuId); setActiveMenuId(null);}} className="w-full text-left px-4 py-2.5 hover:bg-red-500/10 flex items-center gap-3 text-sm text-red-400 hover:text-red-300 transition-colors">
                    <Trash2 size={16} /> Delete
                </button>
                <button onClick={() => {navigator.clipboard.writeText(JSON.stringify(filtered.find(p => p.id === activeMenuId)?.colors)); setActiveMenuId(null);}} className="w-full text-left px-4 py-2.5 hover:bg-white/10 flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors">
                    <Download size={16} /> Copy JSON
                </button>
            </div>
        )}

        <QuickInfoModal />
      </div>
    </div>
  );
};
