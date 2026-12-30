import { useEffect, useRef, useState } from 'react';
import type { Theme } from '@/hooks/useTheme';

interface MosaicDayNightToggleProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const TAU = Math.PI * 2;
const mix = (a: number[], b: number[], k: number) =>
  a.map((v, i) => (v + (b[i] - v) * k) | 0);

/**
 * Interactive Day/Night toggle featuring a mosaic seaside landscape:
 * - Dragging the glass knob smoothly transitions from night to day
 * - Sun sets and moon rises across the sky arc
 * - Lighthouse beam sweeps across the sea at dusk/night
 * - Glass knob acts as a magnifying lens over the mosaic tiles
 */
export function MosaicDayNightToggle({ theme, setTheme }: MosaicDayNightToggleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const [hour, setHour] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem('charitha-hour');
        if (saved !== null) {
          const parsed = Number(saved);
          if (!Number.isNaN(parsed)) return parsed;
        }
      } catch {
        // ignore
      }
    }
    return theme === 'light' ? 12 : 21;
  });

  const hourRef = useRef(hour);
  hourRef.current = hour;

  // Keep slider synced if user clicks the top navbar theme toggle
  useEffect(() => {
    const isDay = hourRef.current >= 6 && hourRef.current < 18;
    if (theme === 'light' && !isDay) {
      setHour(12.5);
    } else if (theme === 'dark' && isDay) {
      setHour(21.5);
    }
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const g = canvas.getContext('2d');
    if (!g) return;

    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement('canvas');
      offscreenRef.current.width = canvas.width;
      offscreenRef.current.height = canvas.height;
    }
    const off = offscreenRef.current;
    const o = off.getContext('2d');
    if (!o) return;

    const W = canvas.width;
    const H = canvas.height;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const drawSeaside = (t: number) => {
      const h = hourRef.current;
      const day = Math.max(
        0,
        Math.min(1, 0.5 + Math.sin(((h - 6) / 24) * TAU) * 1.6)
      );
      const sky = mix([20, 22, 54], [130, 195, 235], day);
      const water = mix([12, 28, 62], [35, 125, 165], day);
      const land = mix([20, 34, 30], [80, 140, 82], day);

      // Mosaic tiles
      for (let x = 0; x < W; x += 6) {
        for (let y = 0; y < H; y += 6) {
          let col = y < H * 0.55 ? sky : water;
          if (x > W * 0.62 && y > H * 0.55 - (x - W * 0.62) * 0.45) {
            col = land;
          }
          const jitter =
            ((x * 7 + y * 13) % 23) -
            11 +
            (y > H * 0.55 ? Math.sin(x * 0.3 + t * 2 + y) * 8 : 0);
          o.fillStyle = `rgb(${col.map((n) => Math.max(0, Math.min(255, n + jitter)))})`;
          o.fillRect(x, y, 5, 5);
        }
      }

      // Sun / Moon arc
      const isSun = h >= 6 && h < 18;
      const arcPos = ((h + (isSun ? -6 : 6)) % 24) / 12;
      o.fillStyle = isSun ? '#ffd36b' : '#e8e6ff';
      o.beginPath();
      o.arc(
        20 + arcPos * (W - 40),
        H * 0.55 - Math.sin(arcPos * Math.PI) * H * 0.42,
        9,
        0,
        TAU
      );
      o.fill();

      // Lighthouse tower
      o.fillStyle = '#f3eee6';
      o.fillRect(W * 0.82, H * 0.14, 8, 26);

      // Sweeping lighthouse beam at dusk/night
      if (day < 0.55) {
        const beamAngle = Math.sin(t * 0.9) * 0.35 + Math.PI;
        o.fillStyle = `rgba(255, 240, 175, ${0.32 * (1 - day)})`;
        o.beginPath();
        o.moveTo(W * 0.84, H * 0.18);
        o.lineTo(
          W * 0.84 + Math.cos(beamAngle - 0.12) * W,
          H * 0.18 + Math.sin(beamAngle - 0.12) * W
        );
        o.lineTo(
          W * 0.84 + Math.cos(beamAngle + 0.12) * W,
          H * 0.18 + Math.sin(beamAngle + 0.12) * W
        );
        o.closePath();
        o.fill();
      }

      // Draw base mosaic
      g.drawImage(off, 0, 0);

      // Magnifying glass lens knob
      const kx = 24 + (h / 24) * (W - 48);
      const ky = H / 2;
      g.save();
      g.beginPath();
      g.arc(kx, ky, 21, 0, TAU);
      g.clip();
      g.drawImage(off, kx - 14, ky - 14, 28, 28, kx - 21, ky - 21, 42, 42);
      g.restore();

      g.strokeStyle = 'rgba(255, 255, 255, 0.88)';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(kx, ky, 21, 0, TAU);
      g.stroke();
    };

    const loop = (ms: number) => {
      drawSeaside(ms / 1000);
      if (!calm) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    drawSeaside(0);
    if (!calm) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setHour(val);
    try {
      window.localStorage.setItem('charitha-hour', String(val));
    } catch {
      // ignore
    }
    const shouldBeLight = val >= 6 && val < 18;
    const nextTheme: Theme = shouldBeLight ? 'light' : 'dark';
    if (nextTheme !== theme) {
      setTheme(nextTheme);
    }
  };

  const formattedHour = `${String(Math.floor(hour)).padStart(2, '0')}:00`;

  return (
    <div
      title={`Time of day: ${formattedHour} — Drag to switch Day / Night`}
      className="fixed left-4 bottom-4 z-40 h-[46px] w-[124px] sm:h-[52px] sm:w-[146px] rounded-full overflow-hidden border border-[var(--border-strong)] shadow-elevated backdrop-blur-md focus-within:ring-2 focus-within:ring-accent"
    >
      <canvas
        ref={canvasRef}
        width={200}
        height={72}
        aria-hidden="true"
        className="h-full w-full block"
      />
      <input
        type="range"
        min={0}
        max={23.9}
        step={0.1}
        value={hour}
        onChange={handleChange}
        aria-label="Day and night mosaic slider"
        className="absolute inset-0 h-full w-full opacity-0 cursor-ew-resize"
      />
    </div>
  );
}
