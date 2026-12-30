import type { Variants, Transition } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const STUDIO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const springSnappy: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 30,
};

export const viewportOnce = {
  once: true,
  amount: 'some' as const,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: STUDIO_EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
};

export const lineReveal: Variants = {
  hidden: { y: '108%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.72, ease: STUDIO_EASE },
  },
};

export const imageMaskReveal: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.68, ease: STUDIO_EASE },
  },
};

export const cardPop: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.56, ease: STUDIO_EASE },
  },
};
