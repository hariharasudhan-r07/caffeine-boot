import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Terminal,
  GraduationCap,
  X,
  ExternalLink,
  Cpu,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export function BioView({ onSubModalChange }) {
  const { profile, resume } = portfolioData;
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    onSubModalChange?.(resumeOpen);
  }, [resumeOpen, onSubModalChange]);

  useEffect(() => {
    if (!resumeOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc, true);
    return () => window.removeEventListener('keydown', handleEsc, true);
  }, [resumeOpen]);

  const handleDownloadResume = () => {
    const content = [
      `${profile.name} (${profile.handle})`,
      resume.headline,
      `GitHub: ${portfolioData.contact.github}`,
      `Email: ${portfolioData.contact.email}`,
      '',
      'SUMMARY',
      resume.summary,
      '',
      'EDUCATION',
      ...resume.education.map(
        (ed) => `- ${ed.degree} | ${ed.institution} (${ed.period})\n  ${ed.details}`
      ),
      '',
      'EXPERIENCE',
      ...resume.experience.map(
        (ex) =>
          `- ${ex.role} @ ${ex.org} (${ex.period})\n  ` +
          ex.points.map((pt) => `* ${pt}`).join('\n  ')
      ),
      '',
      'CORE STACK',
      resume.coreStack.join(', '),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = resume.fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
      {/* Left Column: Developer Profile Card & Bio */}
      <div className="md:col-span-7 space-y-4">
        <div className="rounded-2xl bg-[#111111] border border-[#262626] p-4 md:p-5">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#1f1f1f]">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#FF5500]" />
              <span className="font-mono text-[10px] font-bold tracking-wider text-white uppercase">
                Developer ID // Profile
              </span>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-white/60">
              <MapPin className="w-3 h-3 text-[#FF5500]" />
              {profile.location}
            </span>
          </div>

          <div className="mt-3.5">
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              {profile.name}
            </h3>
            <p className="font-mono text-xs text-[#FF5500] mt-0.5">
              {profile.title} · {profile.handle}
            </p>
          </div>

          {/* System Spec Key-Value Matrix */}
          <dl className="mt-4 grid grid-cols-2 gap-2">
            {profile.systemSpec.map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl bg-black/80 border border-[#222222] px-3 py-2"
              >
                <dt className="font-mono text-[8px] text-white/45 uppercase tracking-wider">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 font-mono text-[11px] font-semibold text-white truncate">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Engineering Bio */}
          <div className="mt-4 space-y-2.5 text-xs md:text-[13px] leading-relaxed text-white/80">
            {profile.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={() => setResumeOpen(true)}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#FF5500] hover:bg-[#ff6a1f] text-black font-mono text-xs font-bold cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FileText className="w-4 h-4" />
            View / Download Resume
          </motion.button>
        </div>
      </div>

      {/* Right Column: University / Education & Philosophy */}
      <div className="md:col-span-5 space-y-4">
        <div className="rounded-2xl bg-[#111111] border border-[#262626] p-4">
          <div className="flex items-center gap-2 mb-2.5">
            <GraduationCap className="w-4 h-4 text-[#FF5500]" />
            <h4 className="font-mono text-[11px] font-bold tracking-wider text-white uppercase">
              Education
            </h4>
          </div>
          <p className="text-xs font-semibold text-white">{profile.university}</p>
          <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
            <span className="text-white/60">{profile.gradYear}</span>
            <span className="text-[#FF5500] font-bold">{profile.cgpa} CGPA</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#111111] border border-[#262626] p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#FF5500]" />
            <h4 className="font-mono text-[11px] font-bold tracking-wider text-white uppercase">
              Engineering Philosophy
            </h4>
          </div>
          <div className="space-y-2.5">
            {profile.philosophy.map((item) => (
              <div
                key={item.title}
                className="pl-3 border-l-2 border-[#FF5500]/65"
              >
                <div className="text-xs font-semibold text-white">
                  {item.title}
                </div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-white/65">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resume Preview Sheet Anchored Inside Window */}
      <AnimatePresence>
        {resumeOpen && (
          <motion.div
            key="resume-preview-modal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-md flex flex-col p-4 md:p-6"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#262626]">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-[#FF5500] shrink-0" />
                <span className="font-mono text-xs font-bold text-white truncate">
                  resume_preview.txt
                </span>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume preview"
                className="w-7 h-7 rounded-lg bg-[#141414] border border-[#262626] hover:border-[#FF5500] flex items-center justify-center text-white hover:text-[#FF5500] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 os-scroll overflow-y-auto py-4 space-y-3">
              <div className="rounded-xl bg-[#111111] border border-[#262626] p-4">
                <h4 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {profile.name}
                </h4>
                <p className="font-mono text-[10px] text-[#FF5500] mt-0.5">
                  {resume.headline}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-white/80">
                  {resume.summary}
                </p>
              </div>

              <div className="rounded-xl bg-[#111111] border border-[#262626] p-4">
                <div className="font-mono text-[10px] text-[#FF5500] font-bold uppercase tracking-wider mb-2">
                  Education
                </div>
                {resume.education.map((ed, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">
                        {ed.degree}
                      </span>
                      <span className="font-mono text-[10px] text-white/50">
                        {ed.period}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/65 mt-0.5">
                      {ed.institution}
                    </p>
                    <p className="text-[11px] text-white/50 mt-1">{ed.details}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#111111] border border-[#262626] p-4">
                <div className="font-mono text-[10px] text-[#FF5500] font-bold uppercase tracking-wider mb-2">
                  Experience & Labs
                </div>
                {resume.experience.map((ex, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">
                        {ex.role}
                      </span>
                      <span className="font-mono text-[10px] text-white/50">
                        {ex.period}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/65 mt-0.5">{ex.org}</p>
                    <ul className="mt-2 space-y-1.5">
                      {ex.points.map((pt, j) => (
                        <li
                          key={j}
                          className="text-xs text-white/80 pl-3 border-l border-[#FF5500]/60"
                        >
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#111111] border border-[#262626] p-4">
                <div className="font-mono text-[10px] text-[#FF5500] font-bold uppercase tracking-wider mb-2">
                  Core Stack
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {resume.coreStack.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[10px] px-2.5 py-0.5 rounded bg-black border border-[#242424] text-white/85"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#262626] flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadResume}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#FF5500] hover:bg-[#ff6a1f] text-black font-mono text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download TXT
              </button>
              <a
                href={resume.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#111111] border border-[#262626] hover:border-white/50 text-white font-mono text-xs font-semibold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                GitHub Profile
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
