import React, { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { OSShell } from './components/OSShell';
import { BootScreen } from './components/BootScreen';
import { DesktopOS } from './components/DesktopOS';
import { WindowModal } from './components/WindowModal';
import { ControlCenter } from './components/ControlCenter';

export function App() {
  const [isAwake, setIsAwake] = useState(false);
  const [activeApp, setActiveApp] = useState(null);
  const [minimizedApp, setMinimizedApp] = useState(null);

  // OS Settings & Wallpaper Engine State
  const [wallpaper, setWallpaper] = useState(() => {
    try {
      return localStorage.getItem('caffeine_wallpaper') || 'tech-grid';
    } catch {
      return 'tech-grid';
    }
  });
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [coffeeLevel, setCoffeeLevel] = useState(100);
  const [focusMode, setFocusMode] = useState(false);

  const handleSelectWallpaper = useCallback((id) => {
    setWallpaper(id);
    try {
      localStorage.setItem('caffeine_wallpaper', id);
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleWake = useCallback(() => {
    setActiveApp(null);
    setMinimizedApp(null);
    setControlCenterOpen(false);
    setIsAwake(true);
  }, []);

  const handlePowerOff = useCallback(() => {
    setActiveApp(null);
    setMinimizedApp(null);
    setControlCenterOpen(false);
    setIsAwake(false);
  }, []);

  const handleOpenApp = useCallback((appId) => {
    setControlCenterOpen(false);
    setMinimizedApp(null);
    setActiveApp(appId);
  }, []);

  const handleMinimizeApp = useCallback(() => {
    setActiveApp((current) => {
      if (current) setMinimizedApp(current);
      return null;
    });
  }, []);

  const handleCloseApp = useCallback(() => {
    setActiveApp(null);
    setMinimizedApp(null);
  }, []);

  const handleAdjustCoffee = useCallback((delta) => {
    setCoffeeLevel((prev) => Math.max(0, Math.min(100, prev + delta)));
  }, []);

  return (
    <MotionConfig reducedMotion={reduceMotion ? 'always' : 'user'}>
      <OSShell crtEnabled={crtEnabled && isAwake}>
        <AnimatePresence mode="wait">
          {!isAwake ? (
            <BootScreen key="boot" onWake={handleWake} />
          ) : (
            <DesktopOS
              key="desktop"
              wallpaper={wallpaper}
              activeApp={activeApp}
              minimizedApp={minimizedApp}
              onOpenApp={handleOpenApp}
              onPowerOff={handlePowerOff}
              onToggleControlCenter={() => setControlCenterOpen((v) => !v)}
              isControlCenterOpen={controlCenterOpen}
              coffeeLevel={coffeeLevel}
            />
          )}
        </AnimatePresence>

        {/* Floating / Full-Screen OS Window */}
        <AnimatePresence>
          {isAwake && activeApp && (
            <WindowModal
              key={activeApp}
              appId={activeApp}
              onClose={handleCloseApp}
              onMinimize={handleMinimizeApp}
              onPowerOff={handlePowerOff}
              onToggleControlCenter={() => setControlCenterOpen((v) => !v)}
              isControlCenterOpen={controlCenterOpen}
              coffeeLevel={coffeeLevel}
              wallpaper={wallpaper}
              onSelectWallpaper={handleSelectWallpaper}
              crtEnabled={crtEnabled}
              onToggleCrt={() => setCrtEnabled((v) => !v)}
              reduceMotion={reduceMotion}
              onToggleReduceMotion={() => setReduceMotion((v) => !v)}
            />
          )}
        </AnimatePresence>

        {/* Quick Settings Control Center */}
        <AnimatePresence>
          {isAwake && controlCenterOpen && (
            <ControlCenter
              onClose={() => setControlCenterOpen(false)}
              crtEnabled={crtEnabled}
              onToggleCrt={() => setCrtEnabled((v) => !v)}
              reduceMotion={reduceMotion}
              onToggleReduceMotion={() => setReduceMotion((v) => !v)}
              coffeeLevel={coffeeLevel}
              onAdjustCoffee={handleAdjustCoffee}
              focusMode={focusMode}
              onToggleFocus={() => setFocusMode((v) => !v)}
            />
          )}
        </AnimatePresence>
      </OSShell>
    </MotionConfig>
  );
}

export default App;
