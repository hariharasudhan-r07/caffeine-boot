import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Layers,
  X,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

const CATEGORIES = ['All', 'Full-Stack', 'Frontend', 'Tools'];

export function ReposView({ onDetailOpenChange }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    onDetailOpenChange?.(Boolean(selectedProject));
  }, [selectedProject, onDetailOpenChange]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleEsc, true);
    return () => window.removeEventListener('keydown', handleEsc, true);
  }, [selectedProject]);

  return (
    <div className="space-y-4">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Project categories"
        className="flex flex-wrap gap-1.5"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`px-3 py-1 rounded-full font-mono text-[10px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                isActive
                  ? 'bg-[#FF5500] text-black font-bold shadow-[0_0_12px_rgba(255,85,0,0.3)]'
                  : 'bg-[#111111] border border-[#262626] text-white/75 hover:border-[#FF5500]/60'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.03 }}
            onClick={() => setSelectedProject(project)}
            className="group rounded-2xl bg-[#111111] border border-[#262626] hover:border-[#FF5500]/65 p-4 transition-colors cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-[family-name:var(--font-display)] text-sm font-bold text-white group-hover:text-[#FF5500] transition-colors">
                    {project.name}
                  </h3>
                  <span className="font-mono text-[9px] text-white/40">
                    {project.year}
                  </span>
                </div>
                <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-[#FF5500]/15 border border-[#FF5500]/40 text-[#FF5500] font-semibold">
                  {project.category}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-white/80">
                {project.impact}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-black border border-[#242424] text-white/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="mt-4 pt-3 border-t border-[#1e1e1e] flex items-center gap-2">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-[#FF5500] hover:bg-[#ff6a1f] text-black font-mono text-[10px] font-bold transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Live Preview
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl bg-black border border-[#262626] hover:border-white/50 text-white font-mono text-[10px] font-semibold transition-colors"
                >
                  <Github className="w-3 h-3" />
                  Source Code
                </a>
              </div>

              <div className="mt-2 flex items-center justify-end gap-1 font-mono text-[9px] text-white/40 group-hover:text-[#FF5500] transition-colors">
                <span>Inspect case study</span>
                <ChevronRight className="w-3 h-3" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Case-Study Sheet Anchored Inside Window */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="case-study-sheet"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-md flex flex-col p-4 md:p-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div className="flex items-center gap-2 min-w-0">
                <Layers className="w-4 h-4 text-[#FF5500] shrink-0" />
                <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-white truncate">
                  {selectedProject.name} // Case Study
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="w-7 h-7 rounded-lg bg-[#141414] border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white hover:text-[#FF5500] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 os-scroll overflow-y-auto py-4 space-y-3.5">
              <div className="rounded-xl bg-[#111111] border border-[#262626] p-4">
                <span className="font-mono text-[10px] text-[#FF5500] font-bold uppercase tracking-wider">
                  01 // Problem
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                  {selectedProject.caseStudy.problem}
                </p>
              </div>

              <div className="rounded-xl bg-[#111111] border border-[#262626] p-4">
                <span className="font-mono text-[10px] text-[#FF5500] font-bold uppercase tracking-wider">
                  02 // Architecture & Solution
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                  {selectedProject.caseStudy.solution}
                </p>
              </div>

              <div className="rounded-xl bg-[#111111] border border-[#262626] p-4">
                <span className="font-mono text-[10px] text-[#FF5500] font-bold uppercase tracking-wider">
                  03 // Key Features
                </span>
                <ul className="mt-2 space-y-2">
                  {selectedProject.caseStudy.features.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-white/85"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5500] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 border-t border-[#262626] flex items-center gap-2">
              <a
                href={selectedProject.demo}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#FF5500] text-black font-mono text-xs font-bold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Preview
              </a>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#111111] border border-[#262626] text-white font-mono text-xs font-semibold"
              >
                <Github className="w-3.5 h-3.5" />
                Source Code
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
