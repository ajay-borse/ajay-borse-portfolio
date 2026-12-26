import { motion, useReducedMotion } from 'framer-motion';
import type { WorkflowStep } from '../data/portfolio';

interface ProjectWorkflowProps {
  steps: WorkflowStep[];
  accent: '#2F4BFF' | '#7C3AED';
  label: string;
}

export function ProjectWorkflow({ steps, accent, label }: ProjectWorkflowProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="rounded-xl border border-[#E4E4DD] bg-[#FAFAF7] p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#687080]">
          Architecture &amp; Workflow · {label}
        </p>
        <span
          className="h-2 w-2 rounded-full"
          style={{ backgroundColor: accent }}
          aria-hidden="true"
        />
      </div>

      {/* Desktop / Tablet horizontal self-drawing flow */}
      <div className="relative hidden md:block">
        <svg
          viewBox="0 0 800 40"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-[26px] h-8 w-[calc(100%-5rem)]"
        >
          {/* Faint base track */}
          <path
            d="M 0 18 L 800 18"
            stroke="#E4E4DD"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Animated self-drawing path */}
          <motion.path
            d="M 0 18 L 800 18"
            stroke={accent}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Subtle moving pulse dash */}
          {!prefersReduced && (
            <path
              d="M 0 18 L 800 18"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeDasharray="10 26"
              fill="none"
              opacity="0.7"
              className="animate-edge-flow"
            />
          )}
        </svg>

        <div className="relative z-10 grid grid-cols-4 gap-3">
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-md border bg-white font-mono text-[10px] font-semibold"
                  style={{ borderColor: accent, color: accent }}
                >
                  0{idx + 1}
                </span>
                <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[8.5px] font-medium uppercase tracking-wider text-[#687080] border border-[#E4E4DD]">
                  {step.tag}
                </span>
              </div>

              <div className="rounded-lg border border-[#E4E4DD] bg-white p-3">
                <p className="font-display text-xs font-semibold text-[#0B0D12]">
                  {step.title}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#525866]">
                  {step.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile vertical self-drawing flow */}
      <div className="relative flex flex-col gap-3 md:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-[13px] top-4 w-[1.5px] bg-[#E4E4DD]"
        />
        {steps.map((step, idx) => (
          <motion.div
            key={step.id}
            initial={prefersReduced ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="relative z-10 flex items-start gap-3"
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border bg-white font-mono text-[10px] font-semibold"
              style={{ borderColor: accent, color: accent }}
            >
              0{idx + 1}
            </span>
            <div className="flex-1 rounded-lg border border-[#E4E4DD] bg-white px-3 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-xs font-semibold text-[#0B0D12]">
                  {step.title}
                </p>
                <span className="font-mono text-[8.5px] uppercase tracking-wider text-[#687080]">
                  {step.tag}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#525866]">{step.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
