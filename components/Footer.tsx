
import React from 'react';
import { AppView, Language } from '../types';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, language }) => {
  const LinkItem = ({ label, onClick }: { label: string, onClick?: () => void }) => (
    <li 
      onClick={onClick}
      className="group flex items-center gap-2 cursor-pointer w-fit"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--border-color)] group-hover:bg-[var(--light-blue)] transition-colors"></div>
      <span className="text-white/50 text-sm group-hover:text-white transition-colors relative">
        {label}
        <span className="absolute -bottom-1 left-0 w-0 h-px bg-[var(--light-blue)] group-hover:w-full transition-all duration-300"></span>
      </span>
    </li>
  );

  return (
    <footer className="w-full bg-[#02040a] pt-16 pb-10 border-t border-white/5 relative z-10 dark-preserve mt-auto">
         
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-4 flex flex-col gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--mid-blue)] to-[var(--dark-blue)] flex items-center justify-center text-white font-bold shadow-[0_0_20px_rgba(99,102,241,0.3)]">C</div>
                    <span className="font-bold text-xl text-white font-display">Color Utility</span>
                </div>
                <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                    The definitive color intelligence platform for designers and developers. 
                    Generate, analyze, and export professional palettes with precision.
                </p>
                <div className="flex gap-4">
                    {/* Social Placeholders */}
                    {[1, 2, 3].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all cursor-pointer border border-white/5 hover:border-white/20 hover:scale-110">
                            <div className="w-4 h-4 bg-current rounded-sm"></div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="md:col-span-2">
                <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest font-display">Product</h4>
                <ul className="space-y-4">
                    <LinkItem label="Palette Generator" onClick={() => onNavigate(AppView.GENERATOR)} />
                    <LinkItem label="Gradient Creator" onClick={() => onNavigate(AppView.GRADIENT)} />
                    <LinkItem label="Explore Gallery" onClick={() => onNavigate(AppView.GALLERY)} />
                </ul>
            </div>

            <div className="md:col-span-2">
                <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest font-display">Tools</h4>
                <ul className="space-y-4">
                    <LinkItem label="Contrast Checker" onClick={() => onNavigate(AppView.CONTRAST_CHECKER)} />
                    <LinkItem label="Image Picker" onClick={() => onNavigate(AppView.IMAGE_EXTRACTOR)} />
                    <LinkItem label="Font Pairings" onClick={() => onNavigate(AppView.FONTS)} />
                    <LinkItem label="Color Converter" onClick={() => onNavigate(AppView.CONVERTER)} />
                </ul>
            </div>

            <div className="md:col-span-2">
                <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-widest font-display">Company</h4>
                <ul className="space-y-4">
                    <LinkItem label="About Us" onClick={() => onNavigate(AppView.ABOUT)} />
                    <LinkItem label="Careers" onClick={() => onNavigate(AppView.CAREERS)} />
                    <LinkItem label="Privacy Policy" onClick={() => onNavigate(AppView.PRIVACY)} />
                    <LinkItem label="Terms of Service" onClick={() => onNavigate(AppView.TERMS)} />
                </ul>
            </div>
            
            <div className="md:col-span-2">
                 <div className="glass-card p-6 text-center">
                     <div className="text-[var(--light-blue)] font-bold text-2xl mb-1">PRO</div>
                     <div className="text-white/40 text-xs uppercase tracking-wider">Suite Access</div>
                 </div>
            </div>
         </div>

         <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-white/30 text-xs font-mono">
                © 2024 Color Utility Inc.
            </div>
            <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-white/40 text-xs uppercase tracking-wider">All Systems Operational</span>
            </div>
         </div>
      </footer>
  );
};
