import React from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Cpu,
  FolderGit2,
  Share2,
  Award,
  Gamepad2,
  BarChart3,
  Palette,
  Power,
} from 'lucide-react';
import { StatusBar } from './StatusBar';
import { portfolioData } from '../data/portfolioData';

export const DESKTOP_APPS = [
  { id: 'bio', label: 'BIO', subtitle: 'About Me & Education', icon: User },
  { id: 'stack', label: 'STACK', subtitle: 'Technical Skills', icon: Cpu },
  { id: 'repos', label: 'REPOS', subtitle: 'Projects & Code', icon: FolderGit2 },
  { id: 'hubs', label: 'HUBS', subtitle: 'Contact & Social Links', icon: Share2 },
  { id: 'vault', label: 'VAULT', subtitle: 'Achievements & Certificates', icon: Award },
  { id: 'games', label: 'GAMES', subtitle: 'Mini-Games Arcade', icon: Gamepad2 },
  { id: 'stats', label: 'STATS', subtitle: 'GitHub Analytics & Metrics', icon: BarChart3 },
  { id: 'theme', label: 'THEME', subtitle: 'Wallpaper Engine', icon: Palette },
];

export function DesktopOS({
  wallpaper,
  activeApp,
  minimizedApp,
  onOpenApp,
  onPowerOff,
  onToggleControlCenter,
  isControlCenterOpen,
  coffeeLevel,
}) {
  const activeWp = portfolioData.wallpapers.find((w) => w.id === wallpaper);
  const isLightWallpaper = Boolean(activeWp?.isLight);

  return (
    <motion.div
      key="desktop-os"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="relative flex-1 flex flex-col w-full h-full overflow-hidden"
    >
      {/* Active Wallpaper Layer (clean, uncluttered desktop canvas) */}
      <WallpaperBackground wallpaper={wallpaper} />

      {/* Top OS Status Bar */}
      <StatusBar
        onPowerOff={onPowerOff}
        onToggleControlCenter={onToggleControlCenter}
        isControlCenterOpen={isControlCenterOpen}
        coffeeLevel={coffeeLevel}
        sysLoad={activeApp ? 24 : 12}
      />

      {/* Desktop App Icon Grid: left-aligned vertical columns on desktop, 3-col grid on mobile */}
      <main className="relative z-10 flex-1 overflow-y-auto md:overflow-hidden px-5 pt-6 pb-24 md:p-7">
        <div
          aria-label="Desktop Applications"
          className="grid grid-cols-3 gap-x-4 gap-y-5 md:flex md:flex-col md:flex-wrap md:content-start md:h-[calc(100dvh-144px)] md:gap-x-7 md:gap-y-5"
        >
          {DESKTOP_APPS.map((app, index) => {
            const Icon = app.icon;
            const isActive = activeApp === app.id;
            const isMinimized = minimizedApp === app.id;

            return (
              <motion.button
                key={app.id}
                type="button"
                onClick={() => onOpenApp(app.id)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.94 }}
                title={`${app.label} — ${app.subtitle}`}
                className="group flex flex-col items-center justify-start gap-2 w-full md:w-[88px] py-1.5 rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
              >
                {/* Glowing Wireframe Icon Tile */}
                <div
                  className={`relative w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-[#0A0A0A]/90 backdrop-blur-sm border flex items-center justify-center transition-all ${
                    isActive
                      ? 'border-[#FF5500] shadow-[0_0_24px_rgba(255,85,0,0.4)]'
                      : 'border-[#262626] group-hover:border-[#FF5500]/80 group-hover:shadow-[0_0_20px_rgba(255,85,0,0.28)]'
                  }`}
                >
                  <Icon
                    className="w-6 h-6 md:w-7 md:h-7 text-[#FF5500] drop-shadow-[0_0_8px_rgba(255,85,0,0.45)] group-hover:drop-shadow-[0_0_12px_rgba(255,85,0,0.85)] transition-all"
                    strokeWidth={1.65}
                  />

                  {/* Subtle active/minimized dot */}
                  {(isActive || isMinimized) && (
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-1 w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-[#FF5500]' : 'bg-white'
                      }`}
                    />
                  )}
                </div>

                {/* Short Uppercase Monospace Label (no .app extension) */}
                <span
                  className={`font-mono text-[11px] font-semibold tracking-[0.16em] text-white group-hover:text-[#FF5500] transition-colors ${
                    isLightWallpaper
                      ? 'px-2 py-0.5 rounded-md bg-[#0A0A0A]/85 border border-[#262626] backdrop-blur-sm'
                      : ''
                  }`}
                >
                  {app.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </main>

      {/* Bottom Floating OS Dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-3">
        <motion.nav
          aria-label="OS Quick-Launch Dock"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.16 }}
          className="pointer-events-auto flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3.5 py-2 rounded-full bg-[#0A0A0A]/90 backdrop-blur-md border border-[#FF5500]/40 shadow-[0_14px_36px_rgba(0,0,0,0.9),0_0_24px_rgba(255,85,0,0.14)]"
        >
          {DESKTOP_APPS.map((app, idx) => {
            const Icon = app.icon;
            const isOpen = activeApp === app.id;
            const isMin = minimizedApp === app.id;
            // On compact mobile screens keep primary 5 icons + lock in dock so it never overflows
            const hideOnTinyMobile = idx >= 5 ? 'hidden sm:flex' : 'flex';

            return (
              <motion.button
                key={`dock-${app.id}`}
                type="button"
                onClick={() => onOpenApp(app.id)}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.92 }}
                aria-label={`Open ${app.label}`}
                title={`${app.label} — ${app.subtitle}`}
                className={`relative ${hideOnTinyMobile} w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#111111] border items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                  isOpen
                    ? 'border-[#FF5500] text-[#FF5500]'
                    : 'border-[#262626] hover:border-[#FF5500]/70 text-white hover:text-[#FF5500]'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.85} />
                {(isOpen || isMin) && (
                  <span
                    className={`absolute -bottom-1 w-1 h-1 rounded-full ${
                      isOpen ? 'bg-[#FF5500]' : 'bg-white'
                    }`}
                  />
                )}
              </motion.button>
            );
          })}

          <span aria-hidden="true" className="w-px h-5 bg-[#262626] mx-0.5" />

          <motion.button
            type="button"
            onClick={onPowerOff}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Lock and shut down OS"
            title="Lock / Shut Down"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#FF5500]/15 border border-[#FF5500]/50 hover:bg-[#FF5500] text-[#FF5500] hover:text-black flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
          >
            <Power className="w-4 h-4" strokeWidth={2.2} />
          </motion.button>
        </motion.nav>
      </div>
    </motion.div>
  );
}

export function WallpaperBackground({ wallpaper }) {
  const matched = portfolioData.wallpapers.find((w) => w.id === wallpaper);
  if (matched?.image) {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#050505] overflow-hidden">
        <img
          src={matched.image}
          alt=""
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div
          className={`absolute inset-0 ${
            matched.isLight ? 'bg-black/5' : 'bg-black/25'
          }`}
        />
      </div>
    );
  }

  if (wallpaper === 'pure-oled') {
    return <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#000000]" />;
  }

  if (wallpaper === 'dot-matrix') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 wallpaper-dot-matrix"
      />
    );
  }

  if (wallpaper === 'circuit-trace') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#050505]">
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 1200 800"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M 60 0 V 140 L 140 220 H 380" stroke="#FF5500" strokeWidth="1.2" />
          <circle cx="380" cy="220" r="3.5" fill="#FF5500" />
          <path d="M 1140 0 V 180 L 1040 280 H 820" stroke="#FF5500" strokeWidth="1.2" />
          <circle cx="820" cy="280" r="3.5" fill="#FF5500" />
          <path d="M 80 800 V 640 L 180 540 H 420" stroke="#FF5500" strokeWidth="1.2" />
          <circle cx="420" cy="540" r="3.5" fill="#FF5500" />
          <path d="M 1120 800 V 620 L 1010 510 H 780" stroke="#FF5500" strokeWidth="1.2" />
          <circle cx="780" cy="510" r="3.5" fill="#FF5500" />
        </svg>
      </div>
    );
  }

  if (wallpaper === 'radar-hud') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#050505] flex items-center justify-center overflow-hidden"
      >
        <div className="relative w-[780px] h-[780px] flex items-center justify-center opacity-30">
          <div className="absolute w-[240px] h-[240px] rounded-full border border-[#FF5500]/30" />
          <div className="absolute w-[440px] h-[440px] rounded-full border border-[#262626]" />
          <div className="absolute w-[660px] h-[660px] rounded-full border border-[#1a1a1a]" />
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#262626] to-transparent" />
          <div className="absolute inset-y-0 w-px bg-gradient-to-b from-transparent via-[#262626] to-transparent" />
        </div>
      </div>
    );
  }

  // Default: Subtle #050505 technical dark grid
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 wallpaper-tech-grid"
    />
  );
}
