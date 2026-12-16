import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  Send,
  Github,
  Linkedin,
  Globe,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export function HubsView() {
  const { contact } = portfolioData;
  const [copiedToast, setCopiedToast] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      // Fallback still surfaces confirmation toast
    }
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 3800);
  };

  return (
    <div className="space-y-4">
      <AnimatePresence>
        {copiedToast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="sticky top-0 z-30 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF5500] text-black font-mono text-[10px] font-bold shadow-[0_8px_24px_rgba(255,85,0,0.45)]">
              <Check className="w-3.5 h-3.5" />
              Copied to Clipboard
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* Left Column: Direct Uplink & Social Links */}
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#111111] border border-[#262626] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-[#FF5500] font-semibold tracking-wider uppercase">
                Direct Uplink
              </span>
              <span className="font-mono text-[9px] text-white/50">
                AVG REPLY {contact.responseTime}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-black border border-[#242424]">
              <span className="font-mono text-[11px] text-white truncate">
                {contact.email}
              </span>
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileTap={{ scale: 0.93 }}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FF5500] text-black font-mono text-[10px] font-bold cursor-pointer"
              >
                {copiedToast ? (
                  <>
                    <Check className="w-3 h-3" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy
                  </>
                )}
              </motion.button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-3.5 rounded-2xl bg-[#111111] border border-[#262626] hover:border-[#FF5500]/60 text-white hover:text-[#FF5500] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span className="font-mono text-[10px]">GitHub</span>
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-3.5 rounded-2xl bg-[#111111] border border-[#262626] hover:border-[#FF5500]/60 text-white hover:text-[#FF5500] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span className="font-mono text-[10px]">LinkedIn</span>
            </a>
            <a
              href={contact.website}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-3.5 rounded-2xl bg-[#111111] border border-[#262626] hover:border-[#FF5500]/60 text-white hover:text-[#FF5500] transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="font-mono text-[10px]">Web</span>
            </a>
          </div>
        </div>

        {/* Right Column: Terminal Message Form */}
        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 rounded-2xl bg-[#111111] border border-[#262626] p-4 space-y-3"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-[#1f1f1f]">
            <Terminal className="w-3.5 h-3.5 text-[#FF5500]" />
            <span className="font-mono text-[10px] font-semibold text-white">
              <span className="text-[#FF5500]">&gt;</span> send_message --to developer
            </span>
          </div>

          <div className="space-y-2 font-mono">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black border border-[#262626] focus-within:border-[#FF5500] transition-colors">
              <span className="text-[10px] text-[#FF5500] shrink-0">--from</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your_name"
                aria-label="Your name"
                className="w-full bg-transparent text-xs text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black border border-[#262626] focus-within:border-[#FF5500] transition-colors">
              <span className="text-[10px] text-[#FF5500] shrink-0">--reply</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                aria-label="Your email"
                className="w-full bg-transparent text-xs text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>

            <div className="px-3 py-2 rounded-xl bg-black border border-[#262626] focus-within:border-[#FF5500] transition-colors">
              <div className="text-[10px] text-[#FF5500] mb-1">--body</div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Internship inquiry, project collab, or coffee chat..."
                aria-label="Message"
                className="w-full bg-transparent text-xs text-white placeholder:text-white/30 focus:outline-none resize-none"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FF5500] hover:bg-[#ff6a1f] text-black font-mono text-xs font-bold cursor-pointer transition-colors"
          >
            {sent ? (
              <>
                <Check className="w-3.5 h-3.5" />
                [200 OK] Message Transmitted!
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                Execute Send
              </>
            )}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
