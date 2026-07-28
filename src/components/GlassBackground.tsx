import React from 'react';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
  isDark: boolean;
}

export const GlassBackground: React.FC<Props> = ({ theme, isDark }) => {
  // Theme color gradients
  const getThemeColors = () => {
    switch (theme) {
      case 'indigo':
        return {
          blob1: 'bg-indigo-600/35',
          blob2: 'bg-purple-600/30',
          blob3: 'bg-pink-600/25',
        };
      case 'mint':
        return {
          blob1: 'bg-teal-500/30',
          blob2: 'bg-emerald-600/25',
          blob3: 'bg-indigo-600/20',
        };
      case 'cyan':
        return {
          blob1: 'bg-cyan-600/35',
          blob2: 'bg-blue-600/30',
          blob3: 'bg-indigo-600/25',
        };
      case 'rose':
        return {
          blob1: 'bg-rose-600/30',
          blob2: 'bg-pink-600/25',
          blob3: 'bg-indigo-600/25',
        };
      default:
        return {
          blob1: 'bg-indigo-600/35',
          blob2: 'bg-purple-600/30',
          blob3: 'bg-blue-600/25',
        };
    }
  };

  const colors = getThemeColors();

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
      {/* Mesh Background Base matching Frosted Glass palette */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundColor: '#0f172a',
          backgroundImage: `
            radial-gradient(at 0% 0%, hsla(253,16%,7%,1) 0, transparent 50%),
            radial-gradient(at 50% 0%, hsla(225,39%,30%,1) 0, transparent 50%),
            radial-gradient(at 100% 0%, hsla(339,49%,30%,1) 0, transparent 50%),
            radial-gradient(at 0% 100%, hsla(253,30%,12%,1) 0, transparent 50%),
            radial-gradient(at 50% 100%, hsla(225,40%,20%,1) 0, transparent 50%),
            radial-gradient(at 100% 100%, hsla(242,30%,15%,1) 0, transparent 50%)
          `,
        }}
      />

      {/* Atmospheric Frosted Glass Glowing Orbs */}
      <div
        className={`absolute -top-32 -left-20 w-[32rem] h-[32rem] rounded-full blur-[100px] transition-all duration-1000 animate-blob-1 ${colors.blob1}`}
      />
      <div
        className={`absolute top-1/3 -right-24 w-[36rem] h-[36rem] rounded-full blur-[120px] transition-all duration-1000 animate-blob-2 ${colors.blob2}`}
      />
      <div
        className={`absolute -bottom-36 left-1/3 w-[30rem] h-[30rem] rounded-full blur-[110px] transition-all duration-1000 animate-blob-3 ${colors.blob3}`}
      />

      {/* Fine Frosted Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.8) 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />
    </div>
  );
};
