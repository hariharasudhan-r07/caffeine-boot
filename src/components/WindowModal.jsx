import React, { useEffect, useRef, useState } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { Minus, Square, Minimize2, X } from 'lucide-react';
import { DESKTOP_APPS } from './DesktopOS';
import { StatusBar } from './StatusBar';
import { BioView } from './views/BioView';
import { StackView } from './views/StackView';
import { ReposView } from './views/ReposView';
import { HubsView } from './views/HubsView';
import { VaultView } from './views/VaultView';
import { GamesView } from './views/GamesView';
import { StatsView } from './views/StatsView';
import { ThemeView } from './views/ThemeView';

export function WindowModal({
  appId,
  onClose,
  onMinimize,
  onPowerOff,
  onToggleControlCenter,
  isControlCenterOpen,
  coffeeLevel,
  wallpaper,
  onSelectWallpaper,
  crtEnabled,
  onToggleCrt,
  reduceMotion,
  onToggleReduceMotion,
}) {
  const appMeta = DESKTOP_APPS.find((a) => a.id === appId) || {
    id: appId,
    label: appId.toUpperCase(),
    subtitle: 'OS Module',
  };

  const [isMaximized, setIsMaximized] = useState(false);
  const [hasSubModal, setHasSubModal] = useState(false);
  const constraintsRef = useRef(null);
  const dragControls = useDragControls();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !hasSubModal && !isControlCenterOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, hasSubModal, isControlCenterOpen]);

  const handleTitleBarPointerDown = (e) => {
    // Only drag on md+ viewports when not maximized and not clicking control buttons
    if (isMaximized) return;
    if (window.innerWidth < 768) return;
    if (e.target.closest('button')) return;
    dragControls.start(e);
  };

  return (
    <motion.div
      key={`window-backdrop-${appId}`}
      ref={constraintsRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={() => {
        if (!hasSubModal) onClose();
      }}
      className="absolute inset-0 z-30 flex flex-col md:items-center md:justify-center md:bg-black/55 md:backdrop-blur-[2px] md:pt-12 md:pb-20 md:px-4 pointer-events-auto"
    >
      {/* Mobile: Full-Screen App Sheet | Desktop: Draggable / Maximizable OS Window */}
      <motion.div
        key={isMaximized ? 'win-max' : 'win-float'}
        role="dialog"
        aria-modal="true"
        aria-label={`${appMeta.label} — ${appMeta.subtitle}`}
        drag={!isMaximized}
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={constraintsRef}
        dragElastic={0.05}
        dragMomentum={false}
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`relative flex flex-col overflow-hidden bg-[#0A0A0A] md:border md:border-[#FF5500]/60 md:shadow-[0_28px_90px_rgba(0,0,0,0.92),0_0_40px_rgba(255,85,0,0.14)] ${
          isMaximized
            ? 'w-full h-full md:rounded-2xl'
            : 'w-full h-full md:w-[90vw] md:max-w-4xl md:h-[76vh] md:max-h-[76vh] md:rounded-2xl'
        }`}
      >
        {/* Mobile-only OS Status Bar */}
        <div className="md:hidden">
          <StatusBar
            onPowerOff={onPowerOff}
            onToggleControlCenter={onToggleControlCenter}
            isControlCenterOpen={isControlCenterOpen}
            coffeeLevel={coffeeLevel}
            sysLoad={24}
          />
        </div>

        {/* OS Window Title Bar: [■] APP_NAME — Subtitle + (_, □, ×) */}
        <div
          onPointerDown={handleTitleBarPointerDown}
          onDoubleClick={() => {
            if (window.innerWidth >= 768) setIsMaximized((v) => !v);
          }}
          className={`flex items-center justify-between gap-3 px-4 md:px-5 py-2.5 border-b border-[#222222] bg-[#0F0F0F] shrink-0 select-none ${
            !isMaximized ? 'md:cursor-grab md:active:cursor-grabbing' : ''
          }`}
        >
          {/* Left: [■] APP_NAME — Subtitle */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono text-xs text-white/60 shrink-0">
              [<span className="text-[#FF5500]">■</span>]
            </span>
            <h2 className="font-mono text-xs md:text-[13px] font-bold tracking-wider text-white truncate">
              {appMeta.label}{' '}
              <span className="text-white/40 font-normal">
                — {appMeta.subtitle}
              </span>
            </h2>
          </div>

          {/* Right: Minimize (_), Maximize (□), Close (×) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onMinimize}
              aria-label={`Minimize ${appMeta.label}`}
              title="Minimize"
              className="w-7 h-7 rounded-lg bg-[#161616] border border-[#262626] hover:border-[#FF5500] text-white/75 hover:text-[#FF5500] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF5500]"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsMaximized((v) => !v)}
              aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
              title={isMaximized ? 'Restore' : 'Maximize'}
              className="hidden md:flex w-7 h-7 rounded-lg bg-[#161616] border border-[#262626] hover:border-[#FF5500] text-white/75 hover:text-[#FF5500] items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF5500]"
            >
              {isMaximized ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Square className="w-3 h-3" />
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${appMeta.label}`}
              title="Close (Esc)"
              className="w-7 h-7 rounded-lg bg-[#FF5500]/15 border border-[#FF5500]/45 hover:bg-[#FF5500] text-[#FF5500] hover:text-black flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF5500]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Window Body */}
        <div className="flex-1 os-scroll overflow-y-auto p-4 md:p-6">
          {appId === 'bio' && <BioView onSubModalChange={setHasSubModal} />}
          {appId === 'stack' && <StackView />}
          {appId === 'repos' && <ReposView onDetailOpenChange={setHasSubModal} />}
          {appId === 'hubs' && <HubsView />}
          {appId === 'vault' && <VaultView onDetailOpenChange={setHasSubModal} />}
          {appId === 'games' && <GamesView />}
          {appId === 'stats' && <StatsView />}
          {appId === 'theme' && (
            <ThemeView
              wallpaper={wallpaper}
              onSelectWallpaper={onSelectWallpaper}
              crtEnabled={crtEnabled}
              onToggleCrt={onToggleCrt}
              reduceMotion={reduceMotion}
              onToggleReduceMotion={onToggleReduceMotion}
            />
          )}
        </div>

        {/* Mobile Bottom Home Indicator Bar */}
        <div className="md:hidden shrink-0 py-2 bg-[#070707] border-t border-[#181818] flex items-center justify-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Return to desktop"
            className="py-1 px-8 cursor-pointer"
          >
            <span className="block w-24 h-1 rounded-full bg-white/35 hover:bg-[#FF5500] transition-colors" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
