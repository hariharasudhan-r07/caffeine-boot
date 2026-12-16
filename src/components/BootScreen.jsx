import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Power, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function BootScreen({ onWake }) {
  const [booting, setBooting] = useState(false);
  const [visibleLogs, setVisibleLogs] = useState([]);
  const [progress, setProgress] = useState(0);

  const handlePowerPress = useCallback(() => {
    if (booting) return;
    setBooting(true);
    setVisibleLogs([]);
    setProgress(8);
  }, [booting]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (booting) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        handlePowerPress();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [booting, handlePowerPress]);

  useEffect(() => {
    if (!booting) return;

    const timers = [];
    const logs = portfolioData.os.bootLogs;

    logs.forEach((entry, index) => {
      const t = setTimeout(() => {
        setVisibleLogs((prev) => [...prev, entry]);
        setProgress(Math.round(((index + 1) / logs.length) * 100));
      }, entry.delay);
      timers.push(t);
    });

    // ~0.8s boot sequence before revealing Desktop OS
    const completeTimer = setTimeout(() => {
      onWake();
    }, 800);
    timers.push(completeTimer);

    return () => {
      timers.forEach((t) => clearTimeout(t));
    };
  }, [booting, onWake]);

  return (
    <motion.div
      key="boot-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex-1 w-full h-full bg-[#000000] flex flex-col items-center justify-center overflow-hidden select-none"
    >
      <TechnicalGridAndReticles />

      <AnimatePresence mode="wait">
        {!booting ? (
          <motion.div
            key="sleep-state"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.12 }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            {/* Tactile Circular Power Button Glowing in #FF5500 */}
            <div className="relative flex items-center justify-center mb-9">
              <motion.span
                aria-hidden="true"
                animate={{
                  scale: [1, 1.24, 1],
                  opacity: [0.42, 0.1, 0.42],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute w-32 h-32 md:w-36 md:h-36 rounded-full border border-[#FF5500]/55 shadow-[0_0_40px_rgba(255,85,0,0.45)]"
              />
              <motion.span
                aria-hidden="true"
                animate={{
                  scale: [1, 1.12, 1],
                  opacity: [0.5, 0.2, 0.5],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.3,
                }}
                className="absolute w-24 h-24 md:w-28 md:h-28 rounded-full bg-[#FF5500]/12 blur-md"
              />

              <motion.button
                type="button"
                onClick={handlePowerPress}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                aria-label="Power on CAFFEINE-BOOT OS"
                className="group relative w-22 h-22 md:w-24 md:h-24 rounded-full bg-[#0a0a0a] border-2 border-[#FF5500]/85 shadow-[0_0_32px_rgba(255,85,0,0.42),inset_0_1px_0_rgba(255,255,255,0.1)] flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
              >
                <Power
                  className="w-9 h-9 md:w-10 md:h-10 text-[#FF5500] transition-transform duration-200 group-hover:drop-shadow-[0_0_12px_rgba(255,85,0,0.95)]"
                  strokeWidth={2.2}
                />
              </motion.button>
            </div>

            <h1 className="font-mono text-base md:text-lg font-bold tracking-[0.24em] text-white">
              {portfolioData.os.name} //{' '}
              <span className="text-[#FF5500]">{portfolioData.os.version}</span>
            </h1>

            <motion.p
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-3 font-mono text-[11px] md:text-xs tracking-[0.22em] text-white/75 uppercase"
            >
              CLICK OR PRESS <span className="text-white font-semibold">SPACE</span> TO{' '}
              <span className="text-[#FF5500] font-bold">POWER ON</span>
            </motion.p>

            <div className="mt-10 flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#1f1f1f] bg-[#080808]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5500]" />
              <span className="font-mono text-[10px] text-white/50 tracking-wider">
                {portfolioData.profile.handle} // STANDBY MODE
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="boot-sequence"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="relative z-10 w-full max-w-xl px-6 flex flex-col justify-center"
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#262626]">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#FF5500]" />
                <span className="font-mono text-xs font-semibold tracking-wider text-white">
                  {portfolioData.os.kernel}
                </span>
              </div>
              <span className="font-mono text-xs text-[#FF5500] tabular-nums">
                {progress}%
              </span>
            </div>

            <div className="space-y-2.5 min-h-[180px] font-mono text-xs leading-relaxed">
              {visibleLogs.map((log, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <span
                    className={`shrink-0 font-bold ${
                      log.tag === 'READY'
                        ? 'text-black bg-[#FF5500] px-1.5 rounded-[2px]'
                        : 'text-[#FF5500]'
                    }`}
                  >
                    [{log.tag}]
                  </span>
                  <span
                    className={
                      log.tag === 'READY' ? 'text-white font-semibold' : 'text-white/85'
                    }
                  >
                    {log.text}
                  </span>
                </motion.div>
              ))}
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="inline-block w-2 h-4 bg-[#FF5500] align-middle"
              />
            </div>

            <div className="mt-6 h-1 w-full rounded-full bg-[#161616] overflow-hidden">
              <motion.div
                className="h-full bg-[#FF5500] shadow-[0_0_12px_#FF5500]"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TechnicalGridAndReticles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        animate={{ opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 oled-grid-bg [mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,0.45)_10%,black_90%)]"
      />

      {/* Corner Reticle Markers */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-start gap-2">
        <div className="w-5 h-5 border-t-2 border-l-2 border-[#FF5500]/55" />
        <span className="hidden md:inline font-mono text-[9px] text-[#FF5500]/55 tracking-widest">
          SYS.00 // OLED
        </span>
      </div>

      <div className="absolute top-4 right-4 md:top-6 md:right-6 flex items-start gap-2">
        <span className="hidden md:inline font-mono text-[9px] text-[#FF5500]/55 tracking-widest">
          100VW × 100DVH
        </span>
        <div className="w-5 h-5 border-t-2 border-r-2 border-[#FF5500]/55" />
      </div>

      <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 flex items-end gap-2">
        <div className="w-5 h-5 border-b-2 border-l-2 border-[#FF5500]/55" />
        <span className="hidden md:inline font-mono text-[9px] text-white/30 tracking-widest">
          KERNEL READY
        </span>
      </div>

      <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 flex items-end gap-2">
        <span className="hidden md:inline font-mono text-[9px] text-white/30 tracking-widest">
          +5.0V // CAFFEINE
        </span>
        <div className="w-5 h-5 border-b-2 border-r-2 border-[#FF5500]/55" />
      </div>
    </div>
  );
}
