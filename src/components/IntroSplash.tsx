import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { STUDIO_EASE } from '@/animations/motion';

const SESSION_KEY = 'charitha-intro-seen-v4';

const FIRST = 'BOORA'.split('');
const MIDDLE = 'CHARITHA'.split('');
const LAST = 'SRI'.split('');

interface IntroSplashProps {
  forcePlayKey?: number;
  onComplete?: () => void;
}

/**
 * Refined opening animation preserving her original 3-word choreography:
 * - BOORA: 3D vertical flip (rotateX)
 * - CHARITHA: kinetic upward rise + slight rotate in single lavender
 * - SRI: horizontal clip-path wipe with drawn lavender baseline
 */
export function IntroSplash({ forcePlayKey = 0, onComplete }: IntroSplashProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (forcePlayKey === 0) return;
    setCounter(0);
    setVisible(true);
  }, [forcePlayKey]);

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setVisible(false);
    onComplete?.();
  };

  useEffect(() => {
    if (!visible) return;
    const totalMs = 3400;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const pct = Math.max(0, Math.min(100, Math.round((elapsed / (totalMs - 250)) * 100)));
      setCounter(pct);
      if (elapsed < totalMs - 150) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCounter(100);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    const timer = window.setTimeout(dismiss, totalMs);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        window.clearTimeout(timer);
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, forcePlayKey]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`intro-${forcePlayKey}`}
          role="dialog"
          aria-modal="true"
          aria-label="Opening intro animation for Boora Charitha Sri"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.6, delay: 0.08, ease: STUDIO_EASE },
          }}
          className="fixed inset-0 z-[130] overflow-hidden select-none text-[#F6F4FA]"
        >
          {/* Split Curtain Exit */}
          <motion.div
            aria-hidden="true"
            exit={{ y: '-100%', transition: { duration: 0.68, ease: STUDIO_EASE } }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#0B0A10]"
          />
          <motion.div
            aria-hidden="true"
            exit={{ y: '100%', transition: { duration: 0.68, ease: STUDIO_EASE } }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0B0A10]"
          />

          <motion.div
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.25 } }}
            className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-8 sm:px-14 sm:py-10"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#847E96]">
              <span className="inline-flex items-center gap-2 text-[#F6F4FA]">
                <span className="h-2 w-2 rounded-full bg-[#B69AFF]" />
                Charitha Sri
              </span>
              <button
                type="button"
                onClick={dismiss}
                className="rounded-full border border-[#B69AFF]/30 px-4 py-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-[#F6F4FA] hover:bg-[#B69AFF] hover:text-[#0B0A10] transition-colors"
              >
                Skip intro
              </button>
            </div>

            <div className="my-auto flex flex-col items-center text-center [perspective:800px]">
              {/* BOORA — 3D flip */}
              <div className="flex items-baseline justify-center">
                {FIRST.map((char, idx) => (
                  <motion.span
                    key={`f-${idx}`}
                    initial={{ opacity: 0, rotateX: -95 }}
                    animate={{ opacity: 1, rotateX: 0 }}
                    transition={{ duration: 0.65, delay: 0.14 + idx * 0.08, ease: STUDIO_EASE }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="inline-block font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2.4rem,8vw,6.2rem)] text-[#F6F4FA]/50"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* CHARITHA — upward kinetic rise + subtle rotation */}
              <div className="flex items-baseline justify-center">
                {MIDDLE.map((char, idx) => (
                  <motion.span
                    key={`m-${idx}`}
                    initial={{ opacity: 0, y: 48, rotate: 18 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ duration: 0.68, delay: 0.52 + idx * 0.08, ease: STUDIO_EASE }}
                    className="inline-block font-extrabold tracking-[-0.04em] leading-[1.05] text-[clamp(2.3rem,8.4vw,6.5rem)] text-[#B69AFF]"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* SRI — crisp wipe */}
              <div className="relative flex items-baseline justify-center pb-2 mt-1">
                {LAST.map((char, idx) => (
                  <motion.span
                    key={`l-${idx}`}
                    initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 1 }}
                    animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1.28 + idx * 0.16, ease: STUDIO_EASE }}
                    className="inline-block font-bold tracking-[-0.03em] leading-[1.05] text-[clamp(2.4rem,8vw,6.2rem)] text-[#F6F4FA]"
                  >
                    {char}
                  </motion.span>
                ))}
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, delay: 1.85, ease: STUDIO_EASE }}
                  style={{ transformOrigin: 'center center' }}
                  className="absolute left-0 right-0 bottom-0 h-[3px] rounded-full bg-[#B69AFF]"
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 2.0, ease: STUDIO_EASE }}
                className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B4AFC2]"
              >
                Product Management · UI/UX Design
              </motion.p>
            </div>

            <div className="max-w-md w-full mx-auto space-y-2">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#847E96]">
                <span>Loading Portfolio</span>
                <span className="text-[#B69AFF] tabular-nums">{String(counter).padStart(2, '0')}%</span>
              </div>
              <div className="h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3.15, ease: 'linear' }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full w-full bg-[#B69AFF]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
