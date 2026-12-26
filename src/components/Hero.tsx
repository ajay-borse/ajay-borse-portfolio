import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowDownRight,
  FileText,
  Github,
  Linkedin,
  BookOpen,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onExploreWork: () => void;
  onOpenResume: () => void;
}

const FIRST_LINE = 'AJAY';
const SECOND_LINE = 'BORSE';

export function Hero({ onExploreWork, onOpenResume }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22, mass: 0.45 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22, mass: 0.45 });

  // Gentle layered parallax tilt for photo & backing frames
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const backLayer1X = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const backLayer1Y = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const backLayer2X = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const backLayer2Y = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-6, 6]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const letterAnim = (idx: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 42 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.55,
            delay: 0.08 + idx * 0.055,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="hero"
      className="relative z-10 flex min-h-screen flex-col justify-between border-b border-[#E4E4DD] pt-24 pb-10 sm:pt-28"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-10">
        {/* Top meta line */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E4DD] pb-4"
        >
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#687080]">
            <span className="text-[#2F4BFF] font-semibold">01</span>
            <span>Full-Stack Developer</span>
            <span className="hidden sm:inline text-[#CFCFC5]">/</span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <MapPin size={11} /> {PROFILE.location}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4DD] bg-white px-3 py-1 font-mono text-[11px] text-[#0B0D12]">
            <span className="h-2 w-2 rounded-full bg-[#2F4BFF]" />
            <span>{PROFILE.availability}</span>
          </div>
        </motion.div>

        {/* Main asymmetric split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* LEFT: Kinetic Headline & CTAs */}
          <div className="order-2 lg:order-1">
            <h1
              aria-label="Ajay Borse"
              className="font-display font-bold uppercase tracking-[-0.045em] text-[#0B0D12] leading-[0.88] text-[clamp(3.6rem,11.5vw,8.2rem)] select-none"
            >
              <span className="flex overflow-hidden py-1" aria-hidden="true">
                {FIRST_LINE.split('').map((char, i) => (
                  <motion.span
                    key={`f-${i}`}
                    {...letterAnim(i)}
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span className="flex overflow-hidden py-1" aria-hidden="true">
                {SECOND_LINE.split('').map((char, i) => (
                  <motion.span
                    key={`s-${i}`}
                    {...letterAnim(FIRST_LINE.length + i)}
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.span
                  {...letterAnim(FIRST_LINE.length + SECOND_LINE.length)}
                  className="ml-1 inline-block text-[#2F4BFF]"
                >
                  .
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.42 }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#424856]"
            >
              I build reliable full-stack products with{' '}
              <span className="font-medium text-[#0B0D12]">
                Java, Spring Boot, React, TypeScript, Node.js, Python &amp; PostgreSQL
              </span>{' '}
              — and actively explore{' '}
              <span className="font-serif-editorial italic text-xl sm:text-[22px] text-[#7C3AED]">
                Machine Learning &amp; Generative AI.
              </span>
            </motion.p>

            {/* Primary Magnetic CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.52 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <MagneticButton>
                <button
                  type="button"
                  onClick={onExploreWork}
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-[#0B0D12] px-6 py-3.5 text-sm font-medium text-[#FAFAF7] product-shadow transition-colors hover:bg-[#2F4BFF] cursor-pointer"
                >
                  <span>View Case Studies</span>
                  <ArrowDownRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </button>
              </MagneticButton>

              <MagneticButton>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E4E4DD] bg-white px-5 py-3.5 text-sm font-medium text-[#0B0D12] transition-colors hover:border-[#0B0D12] cursor-pointer"
                >
                  <FileText size={15} className="text-[#2F4BFF]" />
                  <span>Resume PDF</span>
                </button>
              </MagneticButton>

              {/* Compact social icon links */}
              <div className="flex items-center gap-1.5 pl-1">
                {[
                  { label: 'GitHub', href: PROFILE.socials.github, icon: Github },
                  { label: 'LinkedIn', href: PROFILE.socials.linkedin, icon: Linkedin },
                  { label: 'Substack', href: PROFILE.socials.substack, icon: BookOpen },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      title={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E4E4DD] bg-white text-[#424856] transition-colors hover:border-[#2F4BFF] hover:text-[#2F4BFF]"
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Layered Depth Portrait Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div
              ref={stageRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ perspective: '1100px' }}
              className="relative w-full max-w-[270px] sm:max-w-[310px] lg:max-w-[340px]"
            >
              {/* Backing architectural offset sheet 1 (electric blue wireframe) */}
              <motion.div
                style={{ x: backLayer2X, y: backLayer2Y }}
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -top-3 h-full w-full rounded-2xl border border-[#2F4BFF]/30 bg-[#2F4BFF]/[0.03]"
              />
              {/* Backing architectural offset sheet 2 (warm white sheet) */}
              <motion.div
                style={{ x: backLayer1X, y: backLayer1Y }}
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-3 -left-3 h-full w-full rounded-2xl border border-[#E4E4DD] bg-[#F2F2EC]"
              />

              {/* Primary tilted portrait frame */}
              <motion.div
                style={{
                  rotateX: prefersReduced ? 0 : rotateX,
                  rotateY: prefersReduced ? 0 : rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative overflow-hidden rounded-2xl border border-[#0B0D12]/12 bg-white p-2 product-shadow-lg"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Ajay Borse — Full-Stack Developer"
                    loading="eager"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between px-2 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#687080]">
                  <span>MCA · MIT-WPU</span>
                  <span className="text-[#0B0D12] font-medium">Pune, IN</span>
                </div>
              </motion.div>

              {/* Floating minimal technical chip */}
              <motion.div
                style={{ x: badgeX, y: badgeY }}
                className="pointer-events-none absolute -bottom-5 right-3 rounded-lg border border-[#E4E4DD] bg-white px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#0B0D12] product-shadow"
              >
                <span className="text-[#7C3AED]">●</span> Java · React · AI/ML
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom verified proof strip */}
      <div className="mx-auto mt-14 w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 divide-x divide-y divide-[#E4E4DD] border border-[#E4E4DD] bg-white sm:grid-cols-4 sm:divide-y-0">
          {[
            { value: '62 / 62', label: 'Automated backend tests passed' },
            { value: '~74%', label: 'StockMind AI dataset accuracy' },
            { value: '03', label: 'Featured full-stack systems' },
            { value: 'Grade A', label: 'MCA · MIT-WPU, Pune' },
          ].map((item) => (
            <div key={item.label} className="px-4 py-4 sm:px-6 sm:py-5">
              <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#0B0D12]">
                {item.value}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#687080]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
