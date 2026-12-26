import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(rawY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || prefersReduced) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="interactive"]'
      );
      setHovered(Boolean(interactive));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[150]">
      {/* Subtle outer spring ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovered ? 40 : 26,
          height: hovered ? 40 : 26,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.84 : 1,
          borderColor: hovered ? '#2F4BFF' : 'rgba(11, 13, 18, 0.35)',
          backgroundColor: hovered ? 'rgba(47, 75, 255, 0.08)' : 'rgba(47, 75, 255, 0)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border"
      />
      {/* Precise center dot */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: hovered ? 0.65 : 1,
          backgroundColor: hovered ? '#2F4BFF' : '#0B0D12',
        }}
        transition={{ duration: 0.1 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
      />
    </div>
  );
}
