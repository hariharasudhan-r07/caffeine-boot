import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const TOTAL_DOTS = 10;

export function StackView() {
  const categories = Object.keys(portfolioData.skills);
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', ...categories];

  const visibleCategories = activeTab === 'All' ? categories : [activeTab];

  return (
    <div className="space-y-4">
      {/* Interactive Module Filter Pills */}
      <div
        role="tablist"
        aria-label="Stack categories"
        className="flex flex-wrap gap-1.5"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-full font-mono text-[10px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                isActive
                  ? 'bg-[#FF5500] text-black font-bold'
                  : 'bg-[#111111] border border-[#262626] text-white/75 hover:border-[#FF5500]/50'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Categorized Tech Stack Modules with Dot-Matrix Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {visibleCategories.map((category, catIdx) => (
          <motion.section
            key={category}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, delay: catIdx * 0.04 }}
            className="rounded-2xl bg-[#111111] border border-[#262626] p-4"
          >
            <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#1f1f1f]">
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-[#FF5500]" />
                <h3 className="font-mono text-xs font-bold tracking-wider text-white uppercase">
                  {category}
                </h3>
              </div>
              <span className="font-mono text-[9px] text-white/45">
                MOD-0{catIdx + 1}
              </span>
            </div>

            <div className="space-y-2">
              {portfolioData.skills[category].map((skill) => (
                <div
                  key={skill.name}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-black/80 border border-[#222222]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-white truncate">
                      {skill.name}
                    </div>
                    <div className="font-mono text-[8px] text-white/45 tracking-wider">
                      {skill.tag}
                    </div>
                  </div>

                  {/* Orange / White Dot-Matrix Proficiency Indicator */}
                  <div
                    className="flex items-center gap-1 shrink-0"
                    aria-label={`${skill.name} proficiency ${skill.dots} out of ${TOTAL_DOTS}`}
                  >
                    {Array.from({ length: TOTAL_DOTS }, (_, idx) => {
                      const active = idx < skill.dots;
                      const isPeak = active && idx === skill.dots - 1;
                      return (
                        <span
                          key={idx}
                          className={`w-1.5 h-1.5 rounded-full ${
                            isPeak
                              ? 'bg-white shadow-[0_0_5px_rgba(255,255,255,0.85)]'
                              : active
                              ? 'bg-[#FF5500]'
                              : 'bg-[#222222]'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>
    </div>
  );
}
