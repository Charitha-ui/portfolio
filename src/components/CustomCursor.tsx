import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * High-performance desktop-only custom cursor.
 * Uses Framer Motion values + refs (zero repeated React re-renders on mousemove)
 * and cleans up every listener on unmount. Disabled on touch devices & reduced-motion.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverState, setHoverState] = useState<'default' | 'interactive' | 'media'>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');

  const visibleRef = useRef(false);
  const hoverStateRef = useRef<'default' | 'interactive' | 'media'>('default');
  const labelRef = useRef('');

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 280, damping: 28, mass: 0.4 });
  const ringY = useSpring(dotY, { stiffness: 280, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (event: MouseEvent) => {
      dotX.set(event.clientX);
      dotY.set(event.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };

    const handleLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const mediaEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (mediaEl) {
        const nextLabel = mediaEl.getAttribute('data-cursor') || 'VIEW';
        if (hoverStateRef.current !== 'media') {
          hoverStateRef.current = 'media';
          setHoverState('media');
        }
        if (labelRef.current !== nextLabel) {
          labelRef.current = nextLabel;
          setCursorLabel(nextLabel);
        }
        return;
      }

      const interactive = target.closest('a, button, [role="tab"], input, textarea');
      if (interactive) {
        if (hoverStateRef.current !== 'interactive') {
          hoverStateRef.current = 'interactive';
          setHoverState('interactive');
        }
        if (labelRef.current !== '') {
          labelRef.current = '';
          setCursorLabel('');
        }
        return;
      }

      if (hoverStateRef.current !== 'default') {
        hoverStateRef.current = 'default';
        setHoverState('default');
      }
      if (labelRef.current !== '') {
        labelRef.current = '';
        setCursorLabel('');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [dotX, dotY]);

  if (!enabled) return null;

  const ringSize = hoverState === 'media' ? 68 : hoverState === 'interactive' ? 42 : 28;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110] hidden md:block">
      {/* Inner precision dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && hoverState !== 'media' ? 1 : 0,
          scale: hoverState === 'interactive' ? 0.5 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-ink"
      />

      {/* Outer trailing ring / contextual label badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor:
            hoverState === 'media'
              ? 'var(--text-primary)'
              : hoverState === 'interactive'
              ? 'var(--accent-soft)'
              : 'transparent',
          borderColor:
            hoverState === 'media'
              ? 'var(--text-primary)'
              : hoverState === 'interactive'
              ? 'var(--accent)'
              : 'var(--border-strong)',
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border"
      >
        {hoverState === 'media' && cursorLabel && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-canvas">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </div>
  );
}
