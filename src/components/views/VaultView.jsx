import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ShieldCheck, X, Calendar, Hash } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const FILTERS = ['ALL', 'ACHIEVEMENT', 'CERTIFICATE'];

export function VaultView({ onDetailOpenChange }) {
  const [filter, setFilter] = useState('ALL');
  const [selectedItem, setSelectedItem] = useState(null);

  const items =
    filter === 'ALL'
      ? portfolioData.vault
      : portfolioData.vault.filter((item) => item.type === filter);

  useEffect(() => {
    onDetailOpenChange?.(Boolean(selectedItem));
  }, [selectedItem, onDetailOpenChange]);

  useEffect(() => {
    if (!selectedItem) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleEsc, true);
    return () => window.removeEventListener('keydown', handleEsc, true);
  }, [selectedItem]);

  return (
    <div className="space-y-4">
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Vault item types"
        className="flex flex-wrap gap-1.5"
      >
        {FILTERS.map((f) => {
          const isActive = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full font-mono text-[10px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#FF5500] text-black font-bold'
                  : 'bg-[#111111] border border-[#262626] text-white/75 hover:border-[#FF5500]/60'
              }`}
            >
              {f}
            </button>
          );
        })}
      </div>

      {/* Achievement & Certificate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, delay: idx * 0.03 }}
            whileHover={{ y: -2, borderColor: 'rgba(255, 85, 0, 0.7)' }}
            className="text-left rounded-2xl bg-[#111111] border border-[#262626] p-4 flex flex-col justify-between cursor-pointer transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[9px] px-2 py-0.5 rounded bg-[#FF5500]/15 border border-[#FF5500]/40 text-[#FF5500] font-bold">
                  {item.type === 'CERTIFICATE' ? (
                    <ShieldCheck className="w-3 h-3" />
                  ) : (
                    <Award className="w-3 h-3" />
                  )}
                  {item.type}
                </span>
                <span className="font-mono text-[10px] text-white/45">
                  {item.date}
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-white">
                {item.title}
              </h3>
              <p className="font-mono text-[10px] text-[#FF5500] mt-0.5">
                {item.issuer}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-white/75">
                {item.summary}
              </p>
            </div>

            <div className="mt-3.5 pt-2.5 border-t border-[#1e1e1e] flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {item.skills.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-black border border-[#242424] text-white/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[9px] text-white/40 shrink-0">
                INSPECT →
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Certificate / Achievement Inspection Sheet */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="vault-inspect"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-md flex flex-col p-4 md:p-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div className="flex items-center gap-2 min-w-0">
                <ShieldCheck className="w-4 h-4 text-[#FF5500] shrink-0" />
                <span className="font-mono text-xs font-bold text-white truncate">
                  VERIFIED CREDENTIAL // {selectedItem.credentialId}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close credential view"
                className="w-7 h-7 rounded-lg bg-[#141414] border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white hover:text-[#FF5500] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center py-4">
              <div className="w-full max-w-lg rounded-3xl bg-[#111111] border-2 border-[#FF5500]/55 p-6 shadow-[0_0_40px_rgba(255,85,0,0.12)] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-[#FF5500] text-black font-bold">
                    {selectedItem.type}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/60">
                    <Calendar className="w-3 h-3 text-[#FF5500]" />
                    {selectedItem.date}
                  </span>
                </div>

                <div>
                  <h4 className="font-[family-name:var(--font-display)] text-lg md:text-xl font-bold text-white">
                    {selectedItem.title}
                  </h4>
                  <p className="font-mono text-xs text-[#FF5500] mt-1">
                    Issued by {selectedItem.issuer}
                  </p>
                </div>

                <p className="text-xs md:text-sm leading-relaxed text-white/80">
                  {selectedItem.summary}
                </p>

                <div className="pt-3 border-t border-[#222222] flex items-center justify-between flex-wrap gap-2">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white/60">
                    <Hash className="w-3 h-3 text-[#FF5500]" />
                    {selectedItem.credentialId}
                  </div>
                  <div className="flex gap-1.5">
                    {selectedItem.skills.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-[9px] px-2 py-0.5 rounded bg-black border border-[#262626] text-white"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
