import React, { useEffect, useState } from 'react';
import { Power, Wifi } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function StatusBar({
  onPowerOff,
  onToggleControlCenter,
  isControlCenterOpen = false,
  coffeeLevel = 100,
  sysLoad = 12,
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const timeStr = now
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toUpperCase();

  const dateStr = now
    .toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
    .toUpperCase();

  return (
    <header className="relative z-30 w-full shrink-0 select-none bg-[#070707]/90 backdrop-blur-md border-b border-[#191919]">
      <div className="w-full px-3 md:px-5 h-10 md:h-11 flex items-center justify-between gap-2">
        {/* Left: Orange Power Icon + CAFFEINE-BOOT OS // v1.0 */}
        <div className="flex items-center gap-2 min-w-0">
          <Power className="w-3.5 h-3.5 text-[#FF5500] shrink-0" strokeWidth={2.4} />
          <span className="font-mono text-[10px] md:text-[11px] font-bold tracking-wider text-white truncate">
            <span className="hidden sm:inline">
              {portfolioData.os.name} //{' '}
              <span className="text-[#FF5500]">{portfolioData.os.version}</span>
            </span>
            <span className="sm:hidden">
              CAFFEINE-BOOT
            </span>
          </span>
        </div>

        {/* Center: Live Digital Clock & Date (10:42 AM // WED, DEC 16) */}
        <button
          type="button"
          onClick={onToggleControlCenter}
          aria-expanded={isControlCenterOpen}
          aria-label="Toggle quick settings"
          title="Quick Settings"
          className={`flex items-center gap-1.5 px-2.5 md:px-3.5 py-1 rounded-full bg-[#111111] border transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF5500] ${
            isControlCenterOpen
              ? 'border-[#FF5500]'
              : 'border-[#262626] hover:border-[#FF5500]/60'
          }`}
        >
          <span className="font-mono text-[10px] md:text-[11px] font-semibold text-white tabular-nums">
            {timeStr}
          </span>
          <span className="hidden md:inline font-mono text-[10px] text-[#FF5500]">//</span>
          <span className="hidden md:inline font-mono text-[10px] text-white/75 tracking-wider">
            {dateStr}
          </span>
        </button>

        {/* Right: COFFEE: 100%, SYS_LOAD: 12%, Wi-Fi/Battery & Power Off */}
        <div className="flex items-center gap-2 md:gap-2.5 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 font-mono text-[10px]">
            <span className="px-2 py-0.5 rounded bg-[#111111] border border-[#242424] text-white/85 tabular-nums">
              COFFEE: <span className="text-[#FF5500] font-bold">{coffeeLevel}%</span>
            </span>
            <span className="px-2 py-0.5 rounded bg-[#111111] border border-[#242424] text-white/85 tabular-nums">
              SYS_LOAD: <span className="text-white font-bold">{sysLoad}%</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5" aria-label="Network and battery status">
            <Wifi className="w-3.5 h-3.5 text-white/90" strokeWidth={2.2} />
            <div className="flex items-center gap-0.5" aria-hidden="true">
              <div className="w-[18px] h-[10px] rounded-[2.5px] border border-white/80 p-[1.5px] flex items-center">
                <div className="h-full w-[86%] rounded-[1px] bg-[#FF5500]" />
              </div>
              <div className="w-[1.5px] h-[4px] rounded-r-sm bg-white/80" />
            </div>
          </div>

          <button
            type="button"
            onClick={onPowerOff}
            aria-label="Power off to lock screen"
            title="Shut Down / Lock"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FF5500]/15 border border-[#FF5500]/50 hover:bg-[#FF5500] text-[#FF5500] hover:text-black font-mono text-[10px] font-bold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
          >
            <Power className="w-3 h-3" strokeWidth={2.3} />
            <span className="hidden sm:inline">SHUT DOWN</span>
          </button>
        </div>
      </div>
    </header>
  );
}
