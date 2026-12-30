import { motion } from 'framer-motion';
import { STUDIO_EASE, viewportOnce } from '@/animations/motion';

interface SectionDividerProps {
  index: string;
  label: string;
}

/**
 * Crisp, energetic animated transition bridge separating sections cleanly.
 */
export function SectionDivider({ index, label }: SectionDividerProps) {
  return (
    <div className="editorial-container">
      <div className="flex items-center gap-4 py-2">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.75, ease: STUDIO_EASE }}
          style={{ transformOrigin: 'left center' }}
          className="h-px flex-1 bg-line"
        />
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.45, delay: 0.1, ease: STUDIO_EASE }}
          className="inline-flex items-center gap-2 rounded-full hairline-border bg-surface px-3.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="text-accent font-medium">{index}</span>
          <span>{label}</span>
        </motion.span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.75, ease: STUDIO_EASE }}
          style={{ transformOrigin: 'right center' }}
          className="h-px flex-1 bg-line"
        />
      </div>
    </div>
  );
}
