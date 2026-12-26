import { useEffect, useRef } from 'react';

export function DotGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const spacing = 34;
    const mouse = { x: -9999, y: -9999, targetX: -9999, targetY: -9999 };
    const radius = 175;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReduced || !isFinePointer) {
        drawStatic();
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(11, 13, 18, 0.10)';
      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const render = () => {
      mouse.x += (mouse.targetX - mouse.x) * 0.14;
      mouse.y += (mouse.targetY - mouse.y) * 0.14;

      ctx.clearRect(0, 0, width, height);

      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius) {
            const influence = 1 - dist / radius;
            const push = influence * influence * 7;
            const angle = Math.atan2(dy, dx);
            const px = x + Math.cos(angle) * push;
            const py = y + Math.sin(angle) * push;
            const dotRadius = 1.05 + influence * 1.45;
            const alpha = 0.11 + influence * 0.42;

            ctx.fillStyle =
              dist < radius * 0.52
                ? `rgba(47, 75, 255, ${alpha})`
                : `rgba(124, 58, 237, ${alpha * 0.85})`;
            ctx.beginPath();
            ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(11, 13, 18, 0.095)';
            ctx.beginPath();
            ctx.arc(x, y, 1.05, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    const handleMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    const handleLeave = () => {
      mouse.targetX = -9999;
      mouse.targetY = -9999;
    };

    resize();
    window.addEventListener('resize', resize);

    if (!prefersReduced && isFinePointer) {
      window.addEventListener('mousemove', handleMove, { passive: true });
      document.addEventListener('mouseleave', handleLeave);
      rafId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
