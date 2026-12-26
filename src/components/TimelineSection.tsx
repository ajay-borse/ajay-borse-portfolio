import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Award, Trophy } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/portfolio';

export function TimelineSection() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="timeline"
      className="relative z-10 border-b border-[#E4E4DD] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#E4E4DD] pb-6"
        >
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#7C3AED]">
              06 / Credentials &amp; Honors
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#0B0D12]">
              Certifications &amp;{' '}
              <span className="font-serif-editorial italic font-normal text-[#2F4BFF]">
                achievements.
              </span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#687080]">
            5 Certifications · 4 Achievements
          </p>
        </motion.div>

        {/* Scroll-driven vertical timeline */}
        <div ref={containerRef} className="relative mx-auto max-w-4xl">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-[2px] bg-[#E4E4DD] md:left-1/2 md:-translate-x-1/2"
          />
          {/* Animated scroll progress line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : lineScale,
              transformOrigin: 'top center',
            }}
            className="absolute bottom-2 left-5 top-2 w-[2px] bg-gradient-to-b from-[#2F4BFF] to-[#7C3AED] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="flex flex-col gap-6">
            {TIMELINE_ENTRIES.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              const Icon = entry.category === 'Achievement' ? Trophy : Award;

              return (
                <motion.div
                  key={entry.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
                  className="relative grid grid-cols-1 pl-14 md:grid-cols-2 md:gap-10 md:pl-0"
                >
                  {/* Center node */}
                  <span
                    aria-hidden="true"
                    style={{ borderColor: entry.accent, color: entry.accent }}
                    className="absolute left-5 top-5 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-white md:left-1/2"
                  >
                    <Icon size={13} />
                  </span>

                  {/* Card alternating sides on md+ */}
                  <div
                    className={`${
                      isLeft
                        ? 'md:col-start-1 md:pr-8'
                        : 'md:col-start-2 md:pl-8'
                    }`}
                  >
                    <div className="rounded-xl border border-[#E4E4DD] bg-white p-5 product-shadow transition-colors hover:border-[#0B0D12]/30">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                          style={{ color: entry.accent }}
                        >
                          {entry.category}
                        </span>
                        <span className="rounded bg-[#FAFAF7] px-2 py-0.5 font-mono text-[9.5px] text-[#525866] border border-[#E4E4DD]">
                          {entry.tag}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-base sm:text-lg font-semibold leading-snug text-[#0B0D12]">
                        {entry.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-[#687080]">
                        {entry.subtitle}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
