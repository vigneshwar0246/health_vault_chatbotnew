import React from 'react';
import { Activity, ShieldAlert, Sun, Moon, Sparkles, Palette, ActivitySquare } from 'lucide-react';
import { ColorTheme } from '../types';

interface Props {
  theme: ColorTheme;
  setTheme: (theme: ColorTheme) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onOpenDisclaimer: () => void;
  onToggleVitalsPanel: () => void;
  isVitalsOpen: boolean;
}

export const HeaderNav: React.FC<Props> = ({
  theme,
  setTheme,
  isDark,
  setIsDark,
  onOpenDisclaimer,
  onToggleVitalsPanel,
  isVitalsOpen,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full px-4 py-3 sm:px-6">
      <div className="max-w-7xl mx-auto glass-card rounded-2xl px-4 py-3 flex items-center justify-between transition-all duration-300">
        
        {/* Logo & Assistant Identity */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/30">
            <Activity className="w-5 h-5 animate-pulse" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white">
                Vitalis AI
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-500/30">
                <Sparkles className="w-3 h-3 text-indigo-400" /> Medical Engine
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Frosted Glass Health & Biometrics Companion
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Theme Mood Selector */}
          <div className="relative group hidden md:flex items-center gap-1.5 p-1 rounded-xl glass-pill">
            <button
              onClick={() => setTheme('indigo')}
              title="Indigo Theme"
              className={`w-6 h-6 rounded-lg bg-indigo-500 transition-all ${
                theme === 'indigo' ? 'ring-2 ring-indigo-400 scale-110' : 'opacity-60 hover:opacity-100'
              }`}
            />
            <button
              onClick={() => setTheme('mint')}
              title="Mint Theme"
              className={`w-6 h-6 rounded-lg bg-teal-500 transition-all ${
                theme === 'mint' ? 'ring-2 ring-teal-400 scale-110' : 'opacity-60 hover:opacity-100'
              }`}
            />
            <button
              onClick={() => setTheme('cyan')}
              title="Cyan Theme"
              className={`w-6 h-6 rounded-lg bg-cyan-500 transition-all ${
                theme === 'cyan' ? 'ring-2 ring-cyan-400 scale-110' : 'opacity-60 hover:opacity-100'
              }`}
            />
            <button
              onClick={() => setTheme('rose')}
              title="Rose Theme"
              className={`w-6 h-6 rounded-lg bg-rose-500 transition-all ${
                theme === 'rose' ? 'ring-2 ring-rose-400 scale-110' : 'opacity-60 hover:opacity-100'
              }`}
            />
          </div>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2 rounded-xl glass-pill text-slate-200 hover:bg-white/10 transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>

          {/* Disclaimer Button */}
          <button
            onClick={onOpenDisclaimer}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl glass-pill text-amber-300 hover:bg-amber-500/10 border-amber-500/30 transition-all"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Disclaimer</span>
          </button>

          {/* Vitals Sidebar Toggle */}
          <button
            onClick={onToggleVitalsPanel}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
              isVitalsOpen
                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                : 'glass-pill text-slate-200 hover:bg-white/10'
            }`}
            title="Toggle Biometric Health Panel"
          >
            <ActivitySquare className="w-4 h-4" />
            <span className="hidden md:inline">Vitals & Tools</span>
          </button>

        </div>
      </div>
    </header>
  );
};
