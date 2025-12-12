
import React from 'react';
import { Monitor, Moon } from 'lucide-react';
import { Language } from '../types';

interface SettingsProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ isDarkMode, onToggleTheme }) => {
  
  const Toggle = ({ active, onToggle }: { active: boolean, onToggle: () => void }) => (
    <div 
        onClick={onToggle}
        className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${active ? 'bg-[var(--mid-blue)]' : 'bg-white/10 border border-white/20'}`}
    >
        <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${active ? 'translate-x-6' : 'translate-x-0'}`}></div>
    </div>
  );

  return (
    <div className="w-full min-h-screen p-4 md:p-8 lg:p-12 animate-fade-in-up">
      <div className="w-full max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

        {/* Preferences */}
        <div className="glass-card p-0 overflow-hidden mb-8">
            <div className="p-6 border-b border-white/5">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <Monitor size={20} className="text-[var(--light-blue)]" /> Preferences
                </h2>
            </div>
            <div className="divide-y divide-white/5">
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-white/5 rounded-lg"><Moon size={18} className="text-white" /></div>
                        <div>
                            <div className="text-white font-medium">Dark Mode</div>
                            <div className="text-xs text-white/40">Switch between light and dark themes</div>
                        </div>
                    </div>
                    <Toggle active={isDarkMode} onToggle={onToggleTheme} />
                </div>
            </div>
        </div>

        {/* About */}
        <div className="mt-8 text-center text-xs text-white/30">
            <p>Designed for Creators</p>
        </div>
      </div>
    </div>
  );
};
