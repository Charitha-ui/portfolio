import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { portfolioData, type LeadershipPhoto } from '@/data/portfolio';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { STUDIO_EASE, cardPop, fadeUp, staggerContainer, viewportOnce } from '@/animations/motion';

export function LeadershipSection() {
  const [showAll, setShowAll] = useState(false);
  const [lightbox, setLightbox] = useState<LeadershipPhoto | null>(null);

  return (
    <section id="leadership" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="blue-smoke" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            04 · Community &amp; Impact
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            Leadership and engagement
          </h2>
        </motion.div>

        {/* Real Event Photos Gallery with Click-to-View Lightbox */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8"
        >
          {portfolioData.leadershipPhotos.map((photo) => (
            <motion.figure key={photo.src} variants={cardPop}>
              <button
                type="button"
                onClick={() => setLightbox(photo)}
                className="group block w-full overflow-hidden rounded-2xl hairline-border bg-surface text-left transition-all duration-300 hover:border-accent"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    style={{ objectPosition: photo.position ?? 'center' }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.06]"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-ink-secondary">
                  {photo.caption}
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </motion.div>

        {/* 3 Leadership & Achievements Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch"
        >
          {portfolioData.leadershipCards.map((card) => {
            const visibleItems = showAll ? card.items : card.items.slice(0, 2);
            return (
              <motion.article key={card.id} variants={cardPop} className="h-full">
                <SpotlightCard className="p-6 h-full flex flex-col">
                  <h3 className="text-xl font-bold text-ink">{card.title}</h3>
                  <p className="mt-1 font-mono text-[11px] text-accent">{card.meta}</p>

                  <ul className="mt-5 pt-4 hairline-t space-y-2.5 flex-1">
                    {visibleItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary transition-transform duration-200 hover:translate-x-1"
                      >
                        <span className="mt-1.5 text-accent font-bold text-xs">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Show All Details Toggle Button */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-pressed={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className={`btn-sheen rounded-full px-6 py-2.5 text-sm font-semibold transition-colors hairline-border ${
              showAll
                ? 'bg-accent text-accent-ink border-accent'
                : 'bg-surface text-ink hover:border-accent hover:text-accent'
            }`}
          >
            {showAll ? 'Show highlights' : 'Show all details'}
          </button>
        </div>
      </div>

      {/* Event Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/88 backdrop-blur-sm p-4 gap-3"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: STUDIO_EASE }}
              src={lightbox.src}
              alt={lightbox.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-[92vw] rounded-2xl border border-white/15 shadow-2xl"
            />
            <p className="text-sm text-white/80">{lightbox.caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
