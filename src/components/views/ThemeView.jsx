import React from 'react';
import { motion } from 'framer-motion';
import { Check, Tv, Sparkles, Palette } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export function ThemeView({
  wallpaper,
  onSelectWallpaper,
  crtEnabled,
  onToggleCrt,
  reduceMotion,
  onToggleReduceMotion,
}) {
  return (
    <div className="space-y-5">
      {/* Wallpaper Engine Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#FF5500]" />
            <h3 className="font-mono text-xs font-bold tracking-wider text-white uppercase">
              Wallpaper Engine
            </h3>
          </div>
          <span className="font-mono text-[10px] text-[#FF5500]">
            ACTIVE: {wallpaper.toUpperCase()}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {portfolioData.wallpapers.map((wp) => {
            const isSelected = wallpaper === wp.id;
            return (
              <motion.button
                key={wp.id}
                type="button"
                onClick={() => onSelectWallpaper(wp.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`text-left rounded-2xl border p-3 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#141414] border-[#FF5500] shadow-[0_0_20px_rgba(255,85,0,0.18)]'
                    : 'bg-[#111111] border-[#262626] hover:border-[#FF5500]/55'
                }`}
              >
                {/* Live Mini Wallpaper Preview */}
                <div className="relative h-20 w-full rounded-xl overflow-hidden border border-[#222222] mb-3 bg-[#050505]">
                  <WallpaperMiniPreview wp={wp} />
                  {isSelected && (
                    <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#FF5500] text-black flex items-center justify-center">
                      <Check className="w-3 h-3" strokeWidth={2.8} />
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-[family-name:var(--font-display)] text-xs font-bold text-white">
                    {wp.name}
                  </span>
                  <span className="font-mono text-[8px] px-1.5 py-0.5 rounded bg-black border border-[#242424] text-[#FF5500]">
                    {wp.tag}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-white/60 leading-snug">
                  {wp.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Display & Accessibility Effects */}
      <div className="pt-3 border-t border-[#1f1f1f]">
        <h3 className="font-mono text-xs font-bold tracking-wider text-white uppercase mb-3">
          Display & Motion Overrides
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            role="switch"
            aria-checked={crtEnabled}
            onClick={onToggleCrt}
            className={`rounded-2xl border p-4 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
              crtEnabled
                ? 'bg-[#FF5500] border-[#FF5500] text-black'
                : 'bg-[#111111] border-[#262626] hover:border-[#FF5500]/55 text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Tv className={`w-4 h-4 ${crtEnabled ? 'text-black' : 'text-[#FF5500]'}`} />
              <div>
                <div className="font-mono text-xs font-bold">CRT Scanlines</div>
                <div
                  className={`text-[11px] ${
                    crtEnabled ? 'text-black/75' : 'text-white/60'
                  }`}
                >
                  Subtle retro horizontal scanlines
                </div>
              </div>
            </div>
            <span className="font-mono text-[10px] font-bold">
              {crtEnabled ? 'ON' : 'OFF'}
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={reduceMotion}
            onClick={onToggleReduceMotion}
            className={`rounded-2xl border p-4 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
              reduceMotion
                ? 'bg-[#FF5500] border-[#FF5500] text-black'
                : 'bg-[#111111] border-[#262626] hover:border-[#FF5500]/55 text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Sparkles
                className={`w-4 h-4 ${reduceMotion ? 'text-black' : 'text-[#FF5500]'}`}
              />
              <div>
                <div className="font-mono text-xs font-bold">Reduce Motion</div>
                <div
                  className={`text-[11px] ${
                    reduceMotion ? 'text-black/75' : 'text-white/60'
                  }`}
                >
                  Minimize OS transitions & springs
                </div>
              </div>
            </div>
            <span className="font-mono text-[10px] font-bold">
              {reduceMotion ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function WallpaperMiniPreview({ wp }) {
  if (wp.image) {
    return (
      <img
        src={wp.image}
        alt={wp.name}
        className="w-full h-full object-cover object-center"
      />
    );
  }
  const { id } = wp;
  if (id === 'pure-oled') {
    return <div className="w-full h-full bg-[#000000]" />;
  }
  if (id === 'dot-matrix') {
    return <div className="w-full h-full wallpaper-dot-matrix" />;
  }
  if (id === 'circuit-trace') {
    return (
      <div className="w-full h-full bg-[#050505] relative">
        <svg className="w-full h-full opacity-50" viewBox="0 0 160 80" fill="none">
          <path d="M 10 0 V 25 L 30 45 H 70" stroke="#FF5500" strokeWidth="1.2" />
          <circle cx="70" cy="45" r="2.5" fill="#FF5500" />
          <path d="M 150 80 V 50 L 125 25 H 95" stroke="#FF5500" strokeWidth="1.2" />
          <circle cx="95" cy="25" r="2.5" fill="#FF5500" />
        </svg>
      </div>
    );
  }
  if (id === 'radar-hud') {
    return (
      <div className="w-full h-full bg-[#050505] flex items-center justify-center">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute w-6 h-6 rounded-full border border-[#FF5500]/60" />
          <div className="absolute w-12 h-12 rounded-full border border-[#333]" />
          <div className="absolute w-16 h-16 rounded-full border border-[#222]" />
        </div>
      </div>
    );
  }
  return <div className="w-full h-full wallpaper-tech-grid" />;
}
