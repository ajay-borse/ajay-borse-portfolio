import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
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
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2F4BFF]">
              05 / Academic Foundation
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#0B0D12]">
              Education{' '}
              <span className="font-serif-editorial italic font-normal text-[#7C3AED]">
                path.
              </span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#687080]">
            2022 – 2027
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.degree}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E4DD] bg-white p-6 sm:p-8 product-shadow"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E4E4DD] pb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                        idx === 0
                          ? 'border-[#2F4BFF]/20 bg-[#2F4BFF]/8 text-[#2F4BFF]'
                          : 'border-[#7C3AED]/20 bg-[#7C3AED]/8 text-[#7C3AED]'
                      }`}
                    >
                      <GraduationCap size={18} />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#687080]">
                      {edu.duration}
                    </span>
                  </div>

                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold ${
                      idx === 0
                        ? 'border-[#2F4BFF]/25 bg-[#2F4BFF]/8 text-[#2F4BFF]'
                        : 'border-[#7C3AED]/25 bg-[#7C3AED]/8 text-[#7C3AED]'
                    }`}
                  >
                    {edu.score}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-[#0B0D12]">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#424856]">{edu.institution}</p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#424856]">
                  {edu.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: idx === 0 ? '#2F4BFF' : '#7C3AED' }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
