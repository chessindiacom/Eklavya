import { useEffect, useRef } from 'react';

/**
 * Interactive geometric lattice & cobalt gravity wave canvas.
 * Runs at 60fps via compositor-friendly 2D canvas, responds to pointer movement,
 * and disables motion gracefully when prefers-reduced-motion is enabled.
 */
export function HeroMotionCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let time = 0;
    let running = true;

    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer lerp
      pointer.x += (pointer.targetX - pointer.x) * 0.1;
      pointer.y += (pointer.targetY - pointer.y) * 0.1;

      const spacing = width < 640 ? 44 : 52;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const maxInfluence = width < 640 ? 150 : 220;

      // Soft cobalt aura around pointer
      if (pointer.active && pointer.x > -200) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          maxInfluence * 1.15
        );
        grad.addColorStop(0, 'rgba(29, 78, 216, 0.11)');
        grad.addColorStop(0.55, 'rgba(29, 78, 216, 0.035)');
        grad.addColorStop(1, 'rgba(29, 78, 216, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw animated architectural dot lattice with subtle wave + pointer displacement
      const points: { x: number; y: number; boost: number }[][] = [];

      for (let r = 0; r < rows; r++) {
        const rowPts: { x: number; y: number; boost: number }[] = [];
        for (let c = 0; c < cols; c++) {
          const baseX = c * spacing;
          const baseY = r * spacing;

          const wave = prefersReduced
            ? 0
            : Math.sin(c * 0.45 + time * 1.1) * Math.cos(r * 0.4 + time * 0.9) * 3.5;

          let dx = 0;
          let dy = 0;
          let boost = 0;

          if (pointer.active) {
            const diffX = baseX - pointer.x;
            const diffY = baseY - pointer.y;
            const dist = Math.hypot(diffX, diffY);
            if (dist < maxInfluence && dist > 0.1) {
              const factor = (1 - dist / maxInfluence);
              const pull = factor * factor * 14;
              dx = (diffX / dist) * pull;
              dy = (diffY / dist) * pull;
              boost = factor;
            }
          }

          rowPts.push({ x: baseX + dx, y: baseY + dy + wave, boost });
        }
        points.push(rowPts);
      }

      // Subtle connecting lines near the cursor for a crisp interactive constellation feel
      if (pointer.active) {
        ctx.lineWidth = 1;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const p = points[r][c];
            if (p.boost < 0.15) continue;

            if (c + 1 < cols) {
              const right = points[r][c + 1];
              const alpha = Math.min(p.boost, right.boost) * 0.28;
              if (alpha > 0.02) {
                ctx.strokeStyle = `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(right.x, right.y);
                ctx.stroke();
              }
            }

            if (r + 1 < rows) {
              const down = points[r + 1][c];
              const alpha = Math.min(p.boost, down.boost) * 0.28;
              if (alpha > 0.02) {
                ctx.strokeStyle = `rgba(29, 78, 216, ${alpha.toFixed(3)})`;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(down.x, down.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      // Render dots
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];
          const radius = 1.2 + p.boost * 1.9;
          const alpha = 0.16 + p.boost * 0.56;
          ctx.fillStyle =
            p.boost > 0.12
              ? `rgba(29, 78, 216, ${alpha.toFixed(3)})`
              : `rgba(17, 19, 21, ${(0.14 + (prefersReduced ? 0 : Math.sin(time + c + r) * 0.03)).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let inView = true;

    const tick = () => {
      if (!running || !inView) return;
      time += 0.016;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const resumeIfActive = () => {
      if (running && inView && !prefersReduced) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!inView) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      pointer.active = inside;
      if (inside) {
        pointer.targetX = e.clientX - rect.left;
        pointer.targetY = e.clientY - rect.top;
        if (pointer.x < -1000) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        }
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      running = !document.hidden;
      resumeIfActive();
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          inView = Boolean(entry?.isIntersecting);
          if (inView) {
            resumeIfActive();
          } else {
            window.cancelAnimationFrame(rafId);
          }
        },
        { threshold: 0.01 }
      );
      io.observe(canvas);
    }

    resize();
    drawFrame();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    resumeIfActive();

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      io?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-motion-canvas"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
