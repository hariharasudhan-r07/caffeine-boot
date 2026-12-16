import React from 'react';

export function OSShell({ children, crtEnabled = false }) {
  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#050505] md:border-2 md:border-[#1F1F1F] flex flex-col">
      {children}

      {/* Optional Retro CRT Scanline Overlay */}
      {crtEnabled && (
        <div
          aria-hidden="true"
          className="crt-scanlines pointer-events-none absolute inset-0 z-50"
        />
      )}
    </div>
  );
}
