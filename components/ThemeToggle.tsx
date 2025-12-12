
import React from 'react';
import { ThemeMode } from '../types';
import { Sun, Sparkles } from 'lucide-react';

interface ThemeToggleProps {
  mode: ThemeMode;
  onToggle: (mode: ThemeMode) => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ mode, onToggle }) => {
  const isDynamic = mode === ThemeMode.DYNAMIC;

  return (
    <div className={`
      relative flex items-center p-1 rounded-full cursor-pointer transition-all duration-500
      ${isDynamic ? 'bg-white/10 backdrop-blur-md border border-white/20' : 'bg-[#242424] border border-gray-800'}
    `}>
      <button
        onClick={() => onToggle(ThemeMode.CLASSIC)}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
          ${!isDynamic ? 'bg-[var(--light-blue)] text-white shadow-[0_0_15px_rgba(231,0,63,0.4)]' : 'text-white/60 hover:text-white'}
        `}
      >
        <Sun size={16} />
        Classic
      </button>
      <button
        onClick={() => onToggle(ThemeMode.DYNAMIC)}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300
          ${isDynamic ? 'bg-[var(--light-blue)] text-white shadow-[0_0_15px_rgba(231,0,63,0.4)]' : 'text-gray-500 hover:text-white'}
        `}
      >
        <Sparkles size={16} />
        Dynamic
      </button>
    </div>
  );
};
