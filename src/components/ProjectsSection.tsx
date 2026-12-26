import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectDashboardPreview } from './ProjectPreviews';
import { ProjectWorkflow } from './ProjectWorkflow';
import { MagneticButton } from './MagneticButton';

function CaseStudyCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const prefersReduced = useReducedMotion();
  const topOffset = 84 + index * 18; // Stacked sticky offset on desktop

  return (
    <article
      id={`project-${project.id}`}
      style={{ top: `${topOffset}px` }}
      className="lg:sticky rounded-2xl border border-[#E4E4DD] bg-white p-5 sm:p-8 lg:p-10 product-shadow-lg scroll-mt-24"
    >
      {/* Top index bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4DD] pb-4">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span
            className="font-semibold"
            style={{ color: project.accent }}
          >
            Case {project.number}
          </span>
          <span className="text-[#CFCFC5]">/</span>
          <span className="text-[#687080]">{project.duration}</span>
        </div>

        <span
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
          style={{
            borderColor: `${project.accent}33`,
            backgroundColor: `${project.accent}0D`,
            color: project.accent,
          }}
        >
          <span>{project.metricBadge.value}</span>
          <span className="hidden sm:inline text-[#424856]">· {project.metricBadge.label}</span>
        </span>
      </div>

      {/* Main split */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:gap-10">
        {/* Left: Info */}
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#687080]">
              {project.subtitle}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0B0D12]">
              {project.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#424856]">
              {project.description}
            </p>

            {/* Key features */}
            <ul className="mt-5 space-y-2.5 text-sm text-[#424856]">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Tech badges */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-[#E4E4DD] bg-[#FAFAF7] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#0B0D12]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action links (Live Demo ONLY when real URL exists) */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {project.liveUrl && (
              <MagneticButton>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
                  style={{ backgroundColor: project.accent }}
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                  <ArrowUpRight size={13} />
                </a>
              </MagneticButton>
            )}
            <MagneticButton>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4DD] bg-white px-5 py-2.5 text-xs font-medium text-[#0B0D12] transition-colors hover:border-[#0B0D12]"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right: Coded Dashboard Preview */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col"
        >
          <ProjectDashboardPreview type={project.previewType} />
        </motion.div>
      </div>

      {/* Bottom: Self-drawing SVG workflow diagram */}
      <div className="mt-7">
        <ProjectWorkflow
          steps={project.workflowSteps}
          accent={project.accent}
          label={project.title}
        />
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative z-10 border-b border-[#E4E4DD] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#E4E4DD] pb-6"
        >
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2F4BFF]">
              03 / Selected Case Studies
            </p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#0B0D12]">
              Systems I have{' '}
              <span className="font-serif-editorial italic font-normal text-[#2F4BFF]">
                shipped.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#525866]">
            Scroll to stack each case study. Preview dashboards explicitly label illustrative UI
            figures as sample data.
          </p>
        </motion.div>

        {/* Full-screen stacking cards */}
        <div className="flex flex-col gap-10 lg:gap-16 lg:pb-12">
          {PROJECTS.map((project, idx) => (
            <CaseStudyCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
