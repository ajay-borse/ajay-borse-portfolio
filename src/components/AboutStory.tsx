import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Users } from 'lucide-react';
import { EXPERIENCE, INTERESTS, PROFILE } from '../data/portfolio';

export function AboutStory() {
  const prefersReduced = useReducedMotion();

  const reveal = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="about"
      className="relative z-10 border-b border-[#E4E4DD] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          {...reveal()}
          className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#E4E4DD] pb-6"
        >
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2F4BFF]">
              02 / Story &amp; Experience
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#0B0D12]">
              Engineering with{' '}
              <span className="font-serif-editorial italic font-normal text-[#7C3AED]">
                clarity.
              </span>
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#687080]">
            2022 – 2027 · Maharashtra, India
          </p>
        </motion.div>

        {/* Story Narrative + Quick Profile Rail */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_0.9fr] lg:gap-16">
          <motion.div {...reveal(0.06)}>
            <p className="font-display text-xl sm:text-2xl lg:text-[27px] font-normal leading-[1.45] tracking-[-0.015em] text-[#0B0D12]">
              {PROFILE.aboutNarrative}
            </p>

            {/* Focus Areas */}
            <div className="mt-8">
              <p className="mb-3 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#687080]">
                Core Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-[#E4E4DD] bg-white px-3 py-1.5 font-mono text-[11px] text-[#424856]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Compact Editorial Spec Card */}
          <motion.aside
            {...reveal(0.12)}
            className="h-fit rounded-2xl border border-[#E4E4DD] bg-white p-6 product-shadow"
          >
            <p className="border-b border-[#E4E4DD] pb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#687080]">
              Profile Snapshot
            </p>
            <dl className="mt-4 divide-y divide-[#E4E4DD] text-sm">
              {[
                { label: 'Name', value: PROFILE.name },
                { label: 'Role', value: PROFILE.roleShort },
                { label: 'Current Study', value: 'MCA · MIT-WPU, Pune' },
                { label: 'Campus Role', value: 'Class Representative (CR)' },
                { label: 'Location', value: PROFILE.location },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#687080]">
                    {row.label}
                  </dt>
                  <dd className="text-right font-medium text-[#0B0D12]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

        {/* Experience Ledger */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERIENCE.map((item, idx) => {
            const Icon = idx === 0 ? Briefcase : Users;
            return (
              <motion.article
                key={item.id}
                {...reveal(0.08 * idx)}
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
                        <Icon size={18} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#687080]">
                          {item.type} · {item.period}
                        </p>
                        <h3 className="font-display text-xl font-semibold text-[#0B0D12]">
                          {item.role}
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-md bg-[#F2F2EC] px-2.5 py-1 font-mono text-[10px] text-[#424856]">
                      {item.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#2F4BFF]">{item.organization}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#424856]">{item.summary}</p>

                  <ul className="mt-4 space-y-2 text-sm text-[#424856]">
                    {item.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B0D12]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {item.metric && (
                  <div className="mt-6 flex items-baseline justify-between border-t border-[#E4E4DD] pt-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#687080]">
                      {item.metric.label}
                    </span>
                    <span className="font-display text-2xl font-bold text-[#2F4BFF]">
                      {item.metric.value}
                    </span>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
