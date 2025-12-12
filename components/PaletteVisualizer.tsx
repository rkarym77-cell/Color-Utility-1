
import React, { useState, useEffect } from 'react';
import { 
  Layout, Settings, Play, SkipForward, SkipBack, Bell, User, Calendar, Check, Monitor, 
  CreditCard, ShoppingCart, MessageCircle, Upload, Search, BarChart, PieChart, 
  MoreHorizontal, Heart, Share2, Star, MapPin, Mail, Lock, Eye, Video, 
  Mic, Phone, Sidebar, ToggleLeft, ToggleRight, AlertCircle, HelpCircle, 
  Menu, ChevronRight, ChevronDown, Plus, X, Pause, Send, Image as ImageIcon,
  FileText, Music, Cloud, Sun, Wifi, Battery, Info
} from 'lucide-react';
import { Palette } from '../types';

interface PaletteVisualizerProps {
    initialPalette?: Palette | null;
}

const MockupCard = ({ title, children }: { title: string, children?: React.ReactNode }) => (
    <div 
      className="relative group h-48 flex flex-col bg-white rounded-[20px] overflow-hidden transition-transform transform hover:scale-[1.02] duration-300"
      style={{
          boxShadow: '0 0 15px rgba(0,0,0,0.1)',
      }}
    >
        <div className="absolute top-4 right-5 text-[9px] font-bold tracking-widest text-gray-300 uppercase z-10 select-none">{title}</div>
        <div className="relative z-0 h-full flex flex-col justify-center p-6">
          {children}
        </div>
    </div>
);

export const PaletteVisualizer: React.FC<PaletteVisualizerProps> = ({ initialPalette }) => {
  const [colors, setColors] = useState(['#1E293B', '#3B82F6', '#10B981', '#F59E0B', '#F1F5F9']);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  
  useEffect(() => {
      if (initialPalette && initialPalette.colors.length > 0) {
          // Fill missing slots with default white or last color
          const newColors = [...initialPalette.colors];
          while (newColors.length < 5) {
              newColors.push(newColors[newColors.length - 1] || '#FFFFFF');
          }
          setColors(newColors.slice(0, 5));
      }
  }, [initialPalette]);

  const updateColor = (index: number, val: string) => {
    const newColors = [...colors];
    newColors[index] = val;
    setColors(newColors);
  };

  const styles = {
      filter: `brightness(${brightness}%) contrast(${contrast}%)`
  };

  // Color Role Helpers
  const C = {
      dark: colors[0],
      primary: colors[1],
      secondary: colors[2],
      accent: colors[3],
      light: colors[4]
  };

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-[1800px] mx-auto">
        <div className="glass-card p-6 md:p-8 mb-8 flex flex-col gap-6 sticky top-24 z-40 backdrop-blur-xl border border-white/20">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                    <Monitor className="text-[var(--light-blue)]" /> UI Visualizer
                    </h1>
                    <p className="text-white/60">Simulating 30 distinct UI components with your palette.</p>
                </div>
                
                <div className="flex gap-2 p-2 bg-white/5 rounded-xl w-full md:w-auto overflow-x-auto">
                    {colors.map((c, i) => (
                        <div key={i} className="relative w-12 h-12 rounded-lg overflow-hidden border border-white/20 group cursor-pointer flex-shrink-0">
                            <input type="color" value={c} onChange={e => updateColor(i, e.target.value)} className="absolute -inset-1 w-[200%] h-[200%] cursor-pointer opacity-0" />
                            <div className="w-full h-full" style={{background: c}}></div>
                            <div className="absolute bottom-0 inset-x-0 bg-black/50 text-[8px] text-white text-center py-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                {i === 0 ? 'Dark' : i === 1 ? 'Pri' : i === 2 ? 'Sec' : i === 3 ? 'Acc' : 'Lgt'}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6" style={styles}>
            
            {/* 1. Login Screen */}
            <MockupCard title="Login">
                <h3 className="font-bold text-xl mb-4" style={{color: C.dark}}>Sign In</h3>
                <div className="space-y-3">
                    <div className="h-10 rounded-lg bg-gray-50 border w-full"></div>
                    <div className="h-10 rounded-lg bg-gray-50 border w-full"></div>
                    <button className="h-10 w-full rounded-lg text-white font-bold shadow-md transition-colors" style={{ backgroundColor: C.primary }}>Login</button>
                </div>
                <div className="mt-3 text-center text-xs font-medium cursor-pointer" style={{color: C.primary}}>Forgot Password?</div>
            </MockupCard>

            {/* 2. Music Player */}
            <MockupCard title="Music Player">
                <div className="flex gap-3 items-center mb-4">
                    <div className="w-14 h-14 rounded-lg shadow-md" style={{backgroundColor: C.accent}}></div>
                    <div>
                        <div className="h-3 w-24 rounded mb-1" style={{backgroundColor: C.dark}}></div>
                        <div className="h-2 w-16 rounded opacity-50" style={{backgroundColor: C.dark}}></div>
                    </div>
                </div>
                <div className="h-1 w-full bg-gray-200 rounded-full mb-4 overflow-hidden">
                    <div className="h-full w-2/3" style={{backgroundColor: C.secondary}}></div>
                </div>
                <div className="flex justify-between items-center px-2">
                    <SkipBack size={20} style={{color: C.dark}} />
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg" style={{backgroundColor: C.primary}}>
                        <Play size={16} fill="currentColor" />
                    </div>
                    <SkipForward size={20} style={{color: C.dark}} />
                </div>
            </MockupCard>

            {/* 3. Product Card */}
            <MockupCard title="E-Commerce">
                <div className="h-24 w-full rounded-lg mb-3 relative overflow-hidden" style={{backgroundColor: C.light}}>
                    <div className="absolute top-2 right-2 p-1 rounded-full bg-white shadow-sm">
                        <Heart size={12} style={{color: C.accent}} />
                    </div>
                </div>
                <div className="flex justify-between items-start mb-2">
                    <div className="h-3 w-20 rounded bg-gray-200"></div>
                    <div className="text-xs font-bold" style={{color: C.primary}}>$299</div>
                </div>
                <button className="w-full py-2 rounded-lg text-xs font-bold text-white flex items-center justify-center gap-2" style={{backgroundColor: C.dark}}>
                    <ShoppingCart size={12} /> Add to Cart
                </button>
            </MockupCard>

            {/* 4. Calendar */}
            <MockupCard title="Calendar">
                <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-sm" style={{color: C.dark}}>October</span>
                    <span className="text-xs text-gray-400">2024</span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-gray-400 mb-1">
                    <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-gray-600">
                    {[...Array(14)].map((_,i) => (
                        <div key={i} className={`h-6 w-6 flex items-center justify-center rounded-full ${i===7 ? 'text-white shadow-sm' : ''}`} style={i===7 ? { backgroundColor: C.primary } : {}}>
                            {10+i}
                        </div>
                    ))}
                </div>
            </MockupCard>

            {/* 5. Analytics Chart */}
            <MockupCard title="Analytics">
                <div className="flex items-center gap-2 mb-4">
                    <BarChart size={16} style={{color: C.secondary}} />
                    <span className="text-xs font-bold text-gray-500">Weekly Growth</span>
                </div>
                <div className="flex items-end justify-between h-20 gap-2">
                    {[40, 70, 30, 80, 50, 90, 60].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, backgroundColor: i % 2 === 0 ? C.primary : C.light }}></div>
                    ))}
                </div>
            </MockupCard>

            {/* 6. User Profile */}
            <MockupCard title="Profile">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full border-4 border-white shadow-md mb-2 overflow-hidden bg-gray-100 flex items-center justify-center" style={{color: C.dark}}>
                        <User size={32} />
                    </div>
                    <div className="h-3 w-24 bg-gray-200 rounded mb-1"></div>
                    <div className="h-2 w-16 bg-gray-100 rounded mb-3"></div>
                    <div className="flex gap-2 w-full">
                        <button className="flex-1 py-1.5 rounded text-xs font-bold text-white" style={{backgroundColor: C.primary}}>Follow</button>
                        <button className="flex-1 py-1.5 rounded text-xs font-bold border" style={{borderColor: C.secondary, color: C.secondary}}>Message</button>
                    </div>
                </div>
            </MockupCard>

            {/* 7. Credit Card */}
            <MockupCard title="Credit Card">
                <div className="w-full h-32 rounded-xl p-4 text-white relative overflow-hidden shadow-lg flex flex-col justify-between" style={{background: `linear-gradient(135deg, ${C.dark}, ${C.primary})`}}>
                    <div className="flex justify-between items-start">
                        <div className="w-8 h-5 rounded bg-yellow-400/80"></div>
                        <div className="text-xs opacity-70">BANK</div>
                    </div>
                    <div>
                        <div className="text-sm font-mono tracking-widest mb-1">•••• •••• •••• 4242</div>
                        <div className="flex justify-between text-[8px] uppercase tracking-wider opacity-80">
                            <span>Jane Doe</span>
                            <span>12/25</span>
                        </div>
                    </div>
                </div>
            </MockupCard>

            {/* 8. Chat Interface */}
            <MockupCard title="Chat">
                <div className="space-y-3">
                    <div className="flex gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0"></div>
                        <div className="p-2 rounded-lg rounded-tl-none text-xs bg-gray-100 text-gray-600 max-w-[80%]">Hey! Check out this palette.</div>
                    </div>
                    <div className="flex gap-2 flex-row-reverse">
                        <div className="w-6 h-6 rounded-full flex-shrink-0" style={{backgroundColor: C.primary}}></div>
                        <div className="p-2 rounded-lg rounded-tr-none text-xs text-white max-w-[80%]" style={{backgroundColor: C.primary}}>Looks amazing! love the accent.</div>
                    </div>
                    <div className="relative mt-2">
                        <input className="w-full bg-gray-50 border rounded-full px-3 py-1.5 text-xs focus:outline-none" placeholder="Type a message..." />
                        <Send size={12} className="absolute right-2 top-2" style={{color: C.primary}} />
                    </div>
                </div>
            </MockupCard>

            {/* 9. Weather Widget */}
            <MockupCard title="Weather">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="text-3xl font-bold" style={{color: C.dark}}>72°</div>
                        <div className="text-xs text-gray-400">San Francisco</div>
                    </div>
                    <Sun size={40} style={{color: C.accent}} />
                </div>
                <div className="mt-4 flex justify-between text-center">
                    {['Mon', 'Tue', 'Wed', 'Thu'].map((d, i) => (
                        <div key={i} className="flex flex-col gap-1 items-center">
                            <span className="text-[10px] text-gray-400">{d}</span>
                            <Cloud size={12} style={{color: C.secondary}} />
                            <span className="text-xs font-bold" style={{color: C.dark}}>{70 + i}°</span>
                        </div>
                    ))}
                </div>
            </MockupCard>

            {/* 10. Settings Toggles */}
            <MockupCard title="Settings">
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Wifi size={16} className="text-gray-400" />
                            <span className="text-sm font-medium" style={{color: C.dark}}>Wi-Fi</span>
                        </div>
                        <div className="w-8 h-4 rounded-full relative transition-colors" style={{backgroundColor: C.secondary}}>
                            <div className="w-3 h-3 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Bell size={16} className="text-gray-400" />
                            <span className="text-sm font-medium" style={{color: C.dark}}>Notifs</span>
                        </div>
                        <div className="w-8 h-4 rounded-full bg-gray-200 relative transition-colors">
                            <div className="w-3 h-3 bg-white rounded-full absolute left-0.5 top-0.5 shadow-sm"></div>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Battery size={16} className="text-gray-400" />
                            <span className="text-sm font-medium" style={{color: C.dark}}>Saver</span>
                        </div>
                        <div className="w-8 h-4 rounded-full relative transition-colors" style={{backgroundColor: C.primary}}>
                            <div className="w-3 h-3 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm"></div>
                        </div>
                    </div>
                </div>
            </MockupCard>

            {/* 11. Pricing Table */}
            <MockupCard title="Pricing">
                <div className="text-center">
                    <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Pro Plan</div>
                    <div className="text-3xl font-bold mb-4" style={{color: C.dark}}>$24<span className="text-sm font-normal text-gray-400">/mo</span></div>
                    <ul className="text-xs text-left space-y-2 mb-4 text-gray-500">
                        <li className="flex items-center gap-2"><Check size={10} style={{color: C.secondary}} /> Unlimited Access</li>
                        <li className="flex items-center gap-2"><Check size={10} style={{color: C.secondary}} /> Priority Support</li>
                        <li className="flex items-center gap-2"><Check size={10} style={{color: C.secondary}} /> Free Updates</li>
                    </ul>
                    <button className="w-full py-2 rounded-lg text-xs font-bold border transition-colors hover:bg-gray-50" style={{borderColor: C.primary, color: C.primary}}>Choose Plan</button>
                </div>
            </MockupCard>

            {/* 12. Notification Toast */}
            <MockupCard title="Notification">
                <div className="flex flex-col gap-3 justify-center h-full">
                    <div className="p-3 rounded-lg shadow-md border-l-4 flex gap-3 bg-white items-start" style={{borderLeftColor: C.secondary}}>
                        <Check size={16} style={{color: C.secondary}} className="mt-0.5" />
                        <div>
                            <div className="text-sm font-bold" style={{color: C.dark}}>Success!</div>
                            <div className="text-xs text-gray-500">Your changes have been saved.</div>
                        </div>
                    </div>
                    <div className="p-3 rounded-lg shadow-md border-l-4 flex gap-3 bg-white items-start" style={{borderLeftColor: C.accent}}>
                        <AlertCircle size={16} style={{color: C.accent}} className="mt-0.5" />
                        <div>
                            <div className="text-sm font-bold" style={{color: C.dark}}>Warning</div>
                            <div className="text-xs text-gray-500">Storage is almost full.</div>
                        </div>
                    </div>
                </div>
            </MockupCard>

            {/* 13. Navigation Menu */}
            <MockupCard title="Navigation">
                <div className="flex flex-col gap-1 w-full">
                    <div className="flex items-center gap-3 p-2 rounded-lg" style={{backgroundColor: `${C.primary}15`, color: C.primary}}>
                        <Layout size={16} />
                        <span className="text-sm font-bold">Dashboard</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-lg text-gray-500 hover:bg-gray-50">
                        <User size={16} />
                        <span className="text-sm">Users</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-lg text-gray-500 hover:bg-gray-50">
                        <Settings size={16} />
                        <span className="text-sm">Settings</span>
                    </div>
                </div>
            </MockupCard>

            {/* 14. Search Bar */}
            <MockupCard title="Search">
                <div className="w-full relative mb-4">
                    <Search size={14} className="absolute left-3 top-3 text-gray-400" />
                    <div className="w-full pl-9 pr-4 py-2.5 rounded-full bg-gray-100 text-sm text-gray-600">Search...</div>
                </div>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-500 p-2 hover:bg-gray-50 rounded cursor-pointer">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div> New Project
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 p-2 hover:bg-gray-50 rounded cursor-pointer">
                        <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: C.primary}}></div> Active Users
                    </div>
                </div>
            </MockupCard>

            {/* 15. File Upload */}
            <MockupCard title="Upload">
                <div className="w-full h-24 border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 bg-gray-50 transition-colors hover:bg-gray-100" style={{borderColor: C.primary}}>
                    <div className="p-2 rounded-full bg-white shadow-sm" style={{color: C.primary}}>
                        <Upload size={16} />
                    </div>
                    <div className="text-[10px] text-gray-500 font-medium">Drag & Drop files here</div>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full mt-3 overflow-hidden">
                    <div className="h-full w-3/4 rounded-full" style={{backgroundColor: C.secondary}}></div>
                </div>
            </MockupCard>

            {/* 16. Video Player */}
            <MockupCard title="Video Player">
                <div className="w-full h-32 bg-gray-900 rounded-lg relative overflow-hidden flex items-center justify-center group">
                    <div className="absolute inset-0 opacity-30" style={{background: `linear-gradient(45deg, ${C.dark}, ${C.primary})`}}></div>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform z-10">
                        <Play size={16} fill="white" className="ml-0.5" />
                    </div>
                    <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                        <div className="flex items-center gap-2">
                            <div className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                                <div className="h-full w-1/2 bg-white rounded-full"></div>
                            </div>
                            <span className="text-[8px] text-white">02:30</span>
                        </div>
                    </div>
                </div>
            </MockupCard>

            {/* 17. Social Post */}
            <MockupCard title="Social Post">
                <div className="flex gap-2 items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-gray-200"></div>
                    <div>
                        <div className="h-2 w-20 bg-gray-200 rounded mb-1"></div>
                        <div className="h-1.5 w-12 bg-gray-100 rounded"></div>
                    </div>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded mb-1.5"></div>
                <div className="h-2 w-3/4 bg-gray-100 rounded mb-3"></div>
                <div className="h-24 w-full rounded-lg mb-3" style={{backgroundColor: C.light}}></div>
                <div className="flex gap-4 text-gray-400">
                    <Heart size={16} />
                    <MessageCircle size={16} />
                    <Share2 size={16} />
                </div>
            </MockupCard>

            {/* 18. Dashboard Widget */}
            <MockupCard title="Widget">
                <div className="flex justify-between items-start mb-2">
                    <div className="p-2 rounded-lg bg-gray-50" style={{color: C.primary}}>
                        <Star size={16} />
                    </div>
                    <span className="text-xs font-bold text-green-500 flex items-center">+12%</span>
                </div>
                <div className="text-2xl font-bold mb-1" style={{color: C.dark}}>4,230</div>
                <div className="text-xs text-gray-400">Total Active Users</div>
            </MockupCard>

            {/* 19. Testimonial */}
            <MockupCard title="Testimonial">
                <div className="text-center">
                    <div className="w-12 h-12 rounded-full border-2 p-0.5 mx-auto mb-3" style={{borderColor: C.accent}}>
                        <div className="w-full h-full rounded-full bg-gray-200"></div>
                    </div>
                    <p className="text-xs italic text-gray-600 mb-3 leading-relaxed">
                        "This product completely transformed how we design our interfaces. Highly recommended!"
                    </p>
                    <div className="text-xs font-bold" style={{color: C.primary}}>Sarah Connor</div>
                    <div className="text-[10px] text-gray-400">Design Lead</div>
                </div>
            </MockupCard>

            {/* 20. Task Item */}
            <MockupCard title="Tasks">
                <div className="space-y-2">
                    {[1, 2, 3].map((_, i) => (
                        <div key={i} className="flex items-center gap-3 p-2 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${i === 0 ? 'bg-primary border-transparent' : 'border-gray-300'}`} style={i === 0 ? {backgroundColor: C.primary} : {}}>
                                {i === 0 && <Check size={10} className="text-white" />}
                            </div>
                            <span className={`text-xs ${i === 0 ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                                {i === 0 ? 'Design System' : i === 1 ? 'Client Meeting' : 'Code Review'}
                            </span>
                            <div className={`ml-auto w-2 h-2 rounded-full ${i === 1 ? 'bg-red-400' : 'bg-gray-200'}`} style={i === 1 ? {backgroundColor: C.accent} : {}}></div>
                        </div>
                    ))}
                </div>
            </MockupCard>

            {/* 21. Pagination */}
            <MockupCard title="Pagination">
                <div className="flex items-center justify-center gap-2 h-full">
                    <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50">
                        <ChevronRight className="rotate-180" size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-lg text-white font-bold text-xs shadow-md" style={{backgroundColor: C.primary}}>1</button>
                    <button className="w-8 h-8 rounded-lg text-gray-600 font-medium text-xs hover:bg-gray-50">2</button>
                    <button className="w-8 h-8 rounded-lg text-gray-600 font-medium text-xs hover:bg-gray-50">3</button>
                    <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50">
                        <ChevronRight size={14} />
                    </button>
                </div>
            </MockupCard>

            {/* 22. Tags/Chips */}
            <MockupCard title="Tags">
                <div className="flex flex-wrap gap-2 content-center h-full">
                    <span className="px-3 py-1 rounded-full text-xs font-medium border" style={{borderColor: C.primary, color: C.primary, backgroundColor: `${C.primary}10`}}>Design</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium border" style={{borderColor: C.secondary, color: C.secondary, backgroundColor: `${C.secondary}10`}}>Development</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium border" style={{borderColor: C.accent, color: C.accent, backgroundColor: `${C.accent}10`}}>Marketing</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">Strategy</span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">Research</span>
                </div>
            </MockupCard>

            {/* 23. Form Elements */}
            <MockupCard title="Forms">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-4" style={{borderColor: C.primary}}></div>
                        <span className="text-xs text-gray-700">Option Selected</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                        <span className="text-xs text-gray-500">Option Default</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-5 rounded-full bg-gray-200 relative">
                            <div className="w-5 h-5 bg-white rounded-full shadow-sm absolute -top-0 left-0 border border-gray-200"></div>
                        </div>
                        <span className="text-xs text-gray-500">Off</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-5 rounded-full relative" style={{backgroundColor: C.secondary}}>
                            <div className="w-5 h-5 bg-white rounded-full shadow-sm absolute -top-0 right-0 border border-gray-200"></div>
                        </div>
                        <span className="text-xs font-medium" style={{color: C.dark}}>On</span>
                    </div>
                </div>
            </MockupCard>

            {/* 24. Alert Box */}
            <MockupCard title="Alert">
                <div className="h-full flex flex-col justify-center gap-3">
                    <div className="p-3 rounded-lg border flex gap-3 items-center" style={{backgroundColor: `${C.accent}15`, borderColor: `${C.accent}40`}}>
                        <HelpCircle size={18} style={{color: C.accent}} />
                        <span className="text-xs font-medium" style={{color: C.dark}}>Update available now.</span>
                    </div>
                    <div className="p-3 rounded-lg border flex gap-3 items-center" style={{backgroundColor: `${C.primary}15`, borderColor: `${C.primary}40`}}>
                        <Info size={18} style={{color: C.primary}} />
                        <span className="text-xs font-medium" style={{color: C.dark}}>New features added.</span>
                    </div>
                </div>
            </MockupCard>

            {/* 25. Steps Progress */}
            <MockupCard title="Stepper">
                <div className="flex items-center justify-between relative z-0 h-full">
                    <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 -z-10 -translate-y-1/2"></div>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md z-10" style={{backgroundColor: C.secondary}}>
                        <Check size={14} />
                    </div>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md z-10" style={{backgroundColor: C.primary}}>
                        2
                    </div>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white border-2 text-gray-400 text-xs font-bold z-10">
                        3
                    </div>
                </div>
            </MockupCard>

            {/* 26. Accordion */}
            <MockupCard title="Accordion">
                <div className="border rounded-lg overflow-hidden">
                    <div className="p-3 bg-gray-50 flex justify-between items-center border-b">
                        <span className="text-xs font-bold" style={{color: C.dark}}>How does it work?</span>
                        <ChevronDown size={14} className="text-gray-500" />
                    </div>
                    <div className="p-3 text-[10px] text-gray-500 leading-relaxed bg-white">
                        It analyzes your color choices and generates specific UI components.
                    </div>
                    <div className="p-3 bg-white flex justify-between items-center border-t">
                        <span className="text-xs font-medium text-gray-600">Is it free?</span>
                        <ChevronRight size={14} className="text-gray-400" />
                    </div>
                </div>
            </MockupCard>

            {/* 27. Tabs */}
            <MockupCard title="Tabs">
                <div className="w-full">
                    <div className="flex border-b border-gray-200 mb-4">
                        <div className="px-4 py-2 text-xs font-bold border-b-2" style={{borderColor: C.primary, color: C.primary}}>Home</div>
                        <div className="px-4 py-2 text-xs font-medium text-gray-500 hover:text-gray-700">Profile</div>
                        <div className="px-4 py-2 text-xs font-medium text-gray-500 hover:text-gray-700">Settings</div>
                    </div>
                    <div className="space-y-2">
                        <div className="h-2 w-full bg-gray-100 rounded"></div>
                        <div className="h-2 w-3/4 bg-gray-100 rounded"></div>
                        <div className="h-2 w-5/6 bg-gray-100 rounded"></div>
                    </div>
                </div>
            </MockupCard>

            {/* 28. Data Table */}
            <MockupCard title="Table">
                <div className="w-full border rounded-lg overflow-hidden">
                    <div className="grid grid-cols-3 bg-gray-50 p-2 border-b">
                        <div className="text-[10px] font-bold text-gray-500 uppercase">Name</div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase">Status</div>
                        <div className="text-[10px] font-bold text-gray-500 uppercase text-right">Role</div>
                    </div>
                    <div className="grid grid-cols-3 p-2 border-b items-center">
                        <div className="text-xs font-medium">Alex</div>
                        <div><span className="text-[8px] px-1.5 py-0.5 rounded-full bg-green-100 text-green-700 font-bold">Active</span></div>
                        <div className="text-xs text-gray-500 text-right">Admin</div>
                    </div>
                    <div className="grid grid-cols-3 p-2 items-center">
                        <div className="text-xs font-medium">Sam</div>
                        <div><span className="text-[8px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-600 font-bold">Offline</span></div>
                        <div className="text-xs text-gray-500 text-right">User</div>
                    </div>
                </div>
            </MockupCard>

            {/* 29. Modal Dialog */}
            <MockupCard title="Modal">
                <div className="absolute inset-0 bg-black/5 backdrop-blur-[1px] flex items-center justify-center p-4 rounded-2xl z-0">
                    <div className="bg-white rounded-lg shadow-2xl p-4 w-full max-w-[200px] transform scale-100">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-bold" style={{color: C.dark}}>Confirm</span>
                            <X size={12} className="text-gray-400" />
                        </div>
                        <p className="text-[10px] text-gray-500 mb-3">Are you sure you want to proceed?</p>
                        <div className="flex gap-2">
                            <button className="flex-1 py-1 rounded text-[10px] font-bold text-white" style={{backgroundColor: C.primary}}>Yes</button>
                            <button className="flex-1 py-1 rounded text-[10px] font-bold bg-gray-100 text-gray-600">No</button>
                        </div>
                    </div>
                </div>
            </MockupCard>

            {/* 30. Map Pin */}
            <MockupCard title="Map">
                <div className="w-full h-full rounded-lg bg-gray-100 relative overflow-hidden flex items-center justify-center opacity-80" style={{backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '10px 10px'}}>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full transform">
                        <MapPin size={32} style={{color: C.accent, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'}} fill="currentColor" />
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 bg-white p-2 rounded shadow-lg flex items-center gap-2">
                        <div className="w-8 h-8 rounded bg-gray-200"></div>
                        <div>
                            <div className="h-2 w-16 bg-gray-200 rounded mb-1"></div>
                            <div className="h-1.5 w-10 bg-gray-100 rounded"></div>
                        </div>
                    </div>
                </div>
            </MockupCard>

        </div>
      </div>
    </div>
  );
};
