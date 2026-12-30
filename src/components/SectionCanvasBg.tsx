import { useEffect, useRef } from 'react';

export type CanvasBgVariant =
  | 'galaxy'
  | 'pixels'
  | 'rose-smoke'
  | 'blue-smoke'
  | 'indigo-ink';

interface SectionCanvasBgProps {
  variant: CanvasBgVariant;
  className?: string;
}

const TAU = Math.PI * 2;

const STARS = Array.from({ length: 420 }, (_, i) => ({
  d: Math.random(),
  arm: i % 2,
  jitter: Math.random() - 0.5,
}));

function drawBlob(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rgb: string,
  alpha: number
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/**
 * Lightweight, IntersectionObserver-paused 2D Canvas background renderer.
 * Pauses automatically when offscreen or when `prefers-reduced-motion` is enabled.
 */
export function SectionCanvasBg({ variant, className = '' }: SectionCanvasBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = false;
    let rafId = 0;

    const renderFrame = (ms: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);

      if (variant === 'galaxy') {
        // Two-armed spiral galaxy tilted towards the viewer and rotating slowly
        for (const s of STARS) {
          const a = s.d * 7 + s.arm * Math.PI + t * 0.16 + s.jitter * 0.6;
          const r = s.d * w * 0.44;
          ctx.fillStyle = `rgba(214, 200, 255, ${0.85 - s.d * 0.58})`;
          ctx.fillRect(
            w / 2 + Math.cos(a) * r,
            h / 2 + Math.sin(a) * r * 0.42,
            2,
            2
          );
        }
      } else if (variant === 'pixels') {
        // Violet Pixel Waves: square pixels gently expanding & shrinking
        const step = 20;
        for (let x = 0; x < w; x += step) {
          for (let y = 0; y < h; y += step) {
            const v =
              (Math.sin(x * 0.02 + t) +
                Math.sin(y * 0.03 - t * 0.7) +
                Math.sin((x + y) * 0.012 + t * 0.5)) /
              3;
            const size = Math.max(0, v) * 13;
            if (size > 0.5) {
              ctx.fillStyle = 'rgba(162, 126, 255, 0.52)';
              ctx.fillRect(x - size / 2 + 10, y - size / 2 + 10, size, size);
            }
          }
        }
      } else if (variant === 'rose-smoke') {
        // Soft ring of rose-coloured smoke slowly swirling behind text
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * TAU + t * 0.24;
          const r = Math.min(w, h) * 0.34 + Math.sin(a * 3 + t) * 18;
          drawBlob(
            ctx,
            w / 2 + Math.cos(a) * r * 1.45,
            h / 2 + Math.sin(a) * r,
            58 + Math.sin(t + i) * 18,
            '220, 125, 160',
            0.14
          );
        }
      } else if (variant === 'blue-smoke') {
        // Column of blue smoke gracefully rising from the bottom edge
        for (let i = 0; i < 40; i++) {
          const p = (i / 40 + t * 0.05) % 1;
          drawBlob(
            ctx,
            w * 0.5 + Math.sin(p * 9 + t + i) * w * 0.12 * p,
            h * (1 - p),
            28 + p * 130,
            '96, 152, 255',
            0.15 * (1 - p)
          );
        }
      } else if (variant === 'indigo-ink') {
        // Indigo ink slowly spreading through clear water
        const isLight = !document.documentElement.classList.contains('dark');
        if (isLight) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.fillRect(0, 0, w, h);
        }
        for (let i = 0; i < 34; i++) {
          const p = (i / 34 + t * 0.04) % 1;
          const col = i % 3;
          drawBlob(
            ctx,
            w * (0.25 + col * 0.25) + Math.sin(p * 7 + i) * 60 * p,
            h * p,
            22 + p * 105,
            isLight ? '67, 56, 202' : '99, 86, 232',
            (isLight ? 0.2 : 0.26) * (1 - p)
          );
        }
      }

      if (isVisible && !calm) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        window.cancelAnimationFrame(rafId);
        if (isVisible) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(canvas);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full -z-10 opacity-75 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_45%,transparent_88%)] ${className}`}
    />
  );
}
