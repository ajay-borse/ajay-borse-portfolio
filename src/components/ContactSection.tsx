import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

export function ContactSection({ onNavigate, onOpenResume }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="relative z-10 bg-[#FAFAF7] pt-20 pb-10 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Main Contact Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-[#E4E4DD] bg-white p-7 sm:p-12 lg:p-16 product-shadow-lg"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4DD] pb-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#2F4BFF]">
              07 / Get in Touch
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DD] bg-[#FAFAF7] px-3 py-1 font-mono text-[10.5px] text-[#0B0D12]">
              <span className="h-2 w-2 rounded-full bg-[#2F4BFF]" />
              {PROFILE.availability}
            </span>
          </div>

          <h2 className="mt-8 max-w-4xl font-display font-bold tracking-[-0.04em] text-[#0B0D12] leading-[0.95] text-[clamp(2.5rem,7vw,5.5rem)]">
            Let&apos;s build something{' '}
            <span className="font-serif-editorial italic font-normal text-[#2F4BFF]">
              meaningful.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base text-[#525866]">
            Open to full-time software engineering roles, internships, and collaborative
            full-stack or AI projects. Reach out directly or download my resume below.
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#0B0D12] px-6 py-3.5 text-sm font-medium text-[#FAFAF7] transition-colors hover:bg-[#2F4BFF]"
              >
                <Mail size={16} />
                <span>Send Email</span>
                <ArrowUpRight size={15} />
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4DD] bg-[#FAFAF7] px-5 py-3.5 font-mono text-xs text-[#0B0D12] transition-colors hover:border-[#0B0D12] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-[#2F4BFF]" />
                    <span className="text-[#2F4BFF] font-medium">Copied to clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} className="text-[#687080]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-[#2F4BFF]/25 bg-[#2F4BFF]/8 px-5 py-3.5 text-sm font-medium text-[#2F4BFF] transition-colors hover:bg-[#2F4BFF] hover:text-white"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4DD] bg-white px-4 py-3.5 text-sm font-medium text-[#424856] transition-colors hover:border-[#0B0D12] hover:text-[#0B0D12] cursor-pointer"
            >
              <FileText size={15} />
              <span>Preview PDF</span>
            </button>
          </div>

          {/* Contact & Social Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E4E4DD] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: 'LinkedIn',
                value: 'ajay-borse',
                href: PROFILE.socials.linkedin,
                icon: Linkedin,
                external: true,
              },
              {
                label: 'GitHub',
                value: 'github.com/ajay-borse',
                href: PROFILE.socials.github,
                icon: Github,
                external: true,
              },
              {
                label: 'Substack',
                value: '@ajayborse',
                href: PROFILE.socials.substack,
                icon: BookOpen,
                external: true,
              },
              {
                label: 'Phone',
                value: PROFILE.phone,
                href: PROFILE.phoneHref,
                icon: Phone,
                external: false,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between rounded-xl border border-[#E4E4DD] bg-[#FAFAF7] p-4 transition-colors hover:border-[#2F4BFF]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon size={17} className="shrink-0 text-[#424856] group-hover:text-[#2F4BFF]" />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#687080]">
                        {item.label}
                      </p>
                      <p className="truncate text-sm font-medium text-[#0B0D12]">{item.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-[#687080] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2F4BFF]"
                  />
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom minimal colophon */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#687080]">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            <span className="hidden sm:inline text-[#CFCFC5]">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={11} /> {PROFILE.location}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-1.5 text-[#0B0D12] transition-colors hover:text-[#2F4BFF] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
