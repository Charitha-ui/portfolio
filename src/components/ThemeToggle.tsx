import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import type { Theme } from '@/hooks/useTheme';
import { EDITORIAL_EASE } from '@/animations/motion';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

export function ThemeToggle({ theme, onToggle, className = '' }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`group relative inline-flex h-9 w-9 items-center justify-center rounded-full hairline-border bg-elevated/80 text-ink-secondary hover:text-ink hover:border-line-strong transition-colors duration-300 overflow-hidden ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-accent-soft opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ opacity: 0, rotate: -65, scale: 0.55 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 65, scale: 0.55 }}
          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
          className="relative z-10 flex items-center justify-center"
        >
          {isDark ? <Sun className="h-4 w-4" strokeWidth={1.75} /> : <Moon className="h-4 w-4" strokeWidth={1.75} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
