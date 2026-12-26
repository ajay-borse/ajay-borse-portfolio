import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface BuildLoaderProps {
  onComplete: () => void;
}

const BUILD_STEPS = [
  { label: 'tokens', text: 'Loaded editorial light theme (#FAFAF7 · #2F4BFF)' },
  { label: 'modules', text: 'Indexed 3 case studies & 20 tech graph nodes' },
  { label: 'assets', text: 'Verified resume PDF & interactive diagrams' },
  { label: 'ready', text: 'Build complete — launching portfolio' },
];

export function BuildLoader({ onComplete }: BuildLoaderProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const timers: number[] = [];
    BUILD_STEPS.forEach((_, idx) => {
      timers.push(window.setTimeout(() => setVisibleCount(idx + 1), 160 + idx * 260));
    });
    timers.push(window.setTimeout(() => setExiting(true), 1320));
    timers.push(window.setTimeout(() => onComplete(), 1680));

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setExiting(true);
        window.setTimeout(onComplete, 180);
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete]);

  const progress = Math.round((visibleCount / BUILD_STEPS.length) * 100);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          role="status"
          aria-label="Portfolio build log loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[140] flex flex-col justify-between bg-[#FAFAF7] px-6 py-8 sm:px-10 sm:py-10 text-[#0B0D12]"
        >
          {/* Top hairline header */}
          <div className="flex items-center justify-between border-b border-[#E4E4DD] pb-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#687080]">
              ajay-borse.dev · build log
            </span>
            <button
              type="button"
              onClick={() => {
                setExiting(true);
                window.setTimeout(onComplete, 160);
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4DD] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0B0D12] transition-colors hover:border-[#2F4BFF] hover:text-[#2F4BFF] cursor-pointer"
            >
              <span>Skip</span>
              <ArrowRight size={12} />
            </button>
          </div>

          {/* Center compact build terminal */}
          <div className="mx-auto w-full max-w-xl">
            <div className="rounded-xl border border-[#E4E4DD] bg-white p-5 sm:p-7 product-shadow">
              <div className="flex items-center justify-between border-b border-[#E4E4DD] pb-3 font-mono text-[11px] text-[#687080]">
                <span>$ vite build --mode production</span>
                <span className="font-semibold text-[#2F4BFF]">{progress}%</span>
              </div>

              <div className="mt-4 space-y-2.5 font-mono text-xs sm:text-[13px]">
                {BUILD_STEPS.map((step, idx) => {
                  const shown = idx < visibleCount;
                  const isLast = idx === BUILD_STEPS.length - 1;
                  return (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: shown ? 1 : 0.16, x: shown ? 0 : -4 }}
                      transition={{ duration: 0.22 }}
                      className="flex items-baseline gap-3"
                    >
                      <span
                        className={`w-16 shrink-0 text-[10px] font-semibold uppercase tracking-widest ${
                          shown
                            ? isLast
                              ? 'text-[#7C3AED]'
                              : 'text-[#2F4BFF]'
                            : 'text-[#687080]'
                        }`}
                      >
                        [{step.label}]
                      </span>
                      <span className="text-[#0B0D12]">{step.text}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Crisp progress bar */}
              <div className="mt-6 h-[2px] w-full overflow-hidden bg-[#E4E4DD]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progress / 100 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full bg-gradient-to-r from-[#2F4BFF] to-[#7C3AED]"
                />
              </div>
            </div>
          </div>

          {/* Bottom note */}
          <div className="flex items-center justify-between border-t border-[#E4E4DD] pt-4 font-mono text-[11px] text-[#687080]">
            <span>React 19 · TypeScript · Vite 7</span>
            <span className="hidden sm:inline">Press Esc to skip</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
