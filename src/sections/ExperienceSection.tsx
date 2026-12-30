import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { STUDIO_EASE, fadeUp, viewportOnce } from '@/animations/motion';

export function ExperienceSection() {
  const { experience } = portfolioData;
  const [zoomed, setZoomed] = useState(false);

  return (
    <section id="experience" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="rose-smoke" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            03 · Internship
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            Experience
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SpotlightCard className="p-6 sm:p-9 border-l-[3px] border-l-accent">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Role & Contributions */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <span className="inline-flex rounded-full bg-accent-soft border border-accent/25 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-accent">
                    {experience.period}
                  </span>
                  <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink">
                    {experience.role},{' '}
                    <span className="heading-lavender">{experience.company}</span>
                  </h3>
                </div>

                <ul className="space-y-3 pt-2">
                  {experience.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-ink-secondary transition-transform duration-200 hover:translate-x-1.5 hover:text-ink"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Real Mobizo Figma Screenshot */}
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => setZoomed(true)}
                  aria-label="Enlarge Mobizo Figma design file preview"
                  className="group relative block w-full overflow-hidden rounded-2xl hairline-border bg-elevated text-left"
                >
                  <img
                    src={experience.image}
                    alt={experience.imageAlt}
                    loading="lazy"
                    className="w-full h-auto object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0A10]/80 border border-white/20 text-[#F6F4FA] opacity-85 group-hover:scale-105 transition-transform">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
                <p className="mt-3 text-center font-mono text-[11px] text-ink-muted">
                  {experience.caption} · Click to enlarge
                </p>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label="Close preview"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: STUDIO_EASE }}
              src={experience.image}
              alt={experience.imageAlt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-[92vw] rounded-2xl border border-white/15 shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
