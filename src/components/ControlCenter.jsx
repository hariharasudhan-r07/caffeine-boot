import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tv, Sparkles, Coffee, Target, X } from 'lucide-react';

export function ControlCenter({
  onClose,
  crtEnabled,
  onToggleCrt,
  reduceMotion,
  onToggleReduceMotion,
  coffeeLevel,
  onAdjustCoffee,
  focusMode,
  onToggleFocus,
}) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc, true);
    return () => window.removeEventListener('keydown', handleEsc, true);
  }, [onClose]);

  return (
    <motion.div
      key="control-center-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className="absolute inset-0 z-45 bg-black/65 backdrop-blur-sm flex justify-center items-start px-3.5 pt-12 md:pt-14"
    >
      <motion.section
        role="dialog"
        aria-label="OS Control Center"
        initial={{ opacity: 0, y: -18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.97 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-[#111111] border border-[#262626] shadow-[0_24px_64px_rgba(0,0,0,0.92),0_0_28px_rgba(255,85,0,0.14)] p-4 space-y-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FF5500]" />
            <span className="font-mono text-[10px] font-bold tracking-wider text-white uppercase">
              Control Center
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Control Center"
            className="w-6 h-6 rounded-full bg-black border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white/70 hover:text-[#FF5500] cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <ToggleTile
            icon={Tv}
            label="Scanline CRT"
            active={crtEnabled}
            onClick={onToggleCrt}
          />
          <ToggleTile
            icon={Sparkles}
            label="Reduce Motion"
            active={reduceMotion}
            onClick={onToggleReduceMotion}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <ToggleTile
            icon={Target}
            label="Focus Mode"
            active={focusMode}
            onClick={onToggleFocus}
          />

          <div className="rounded-2xl bg-black/80 border border-[#242424] p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <Coffee className="w-4 h-4 text-[#FF5500]" />
              <span className="font-mono text-[10px] font-bold text-white tabular-nums">
                {coffeeLevel}%
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-1.5">
              <span className="font-mono text-[9px] text-white/60">CAFFEINE</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onAdjustCoffee(-5)}
                  aria-label="Decrease coffee level"
                  className="w-5 h-5 rounded-md bg-[#111111] border border-[#262626] hover:border-[#FF5500] text-xs font-mono text-white cursor-pointer"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => onAdjustCoffee(5)}
                  aria-label="Increase coffee level"
                  className="w-5 h-5 rounded-md bg-[#111111] border border-[#262626] hover:border-[#FF5500] text-xs font-mono text-white cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center font-mono text-[9px] text-white/40 pt-1">
          Click outside or press Esc to dismiss
        </p>
      </motion.section>
    </motion.div>
  );
}

function ToggleTile({ icon: Icon, label, active, onClick }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      onClick={onClick}
      className={`rounded-2xl border p-3 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
        active
          ? 'bg-[#FF5500] border-[#FF5500] text-black'
          : 'bg-black/80 border-[#242424] hover:border-[#FF5500]/50 text-white'
      }`}
    >
      <div className="flex items-center justify-between">
        <Icon className={`w-4 h-4 ${active ? 'text-black' : 'text-[#FF5500]'}`} />
        <span
          className={`font-mono text-[9px] font-bold ${
            active ? 'text-black/80' : 'text-white/45'
          }`}
        >
          {active ? 'ON' : 'OFF'}
        </span>
      </div>
      <div
        className={`mt-2 font-mono text-[10px] font-semibold ${
          active ? 'text-black' : 'text-white'
        }`}
      >
        {label}
      </div>
    </button>
  );
}
