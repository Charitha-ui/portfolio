import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { STUDIO_EASE, fadeUp, viewportOnce } from '@/animations/motion';

export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const steps = portfolioData.journey;
  const activeStep = steps[activeIdx];
  const progress = activeIdx / (steps.length - 1);

  return (
    <section id="journey" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="indigo-ink" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            08 · Product Process
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            How I build products
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SpotlightCard className="p-6 sm:p-10">
            {/* Interactive 5-Step Progress Track */}
            <div className="relative grid grid-cols-5 gap-2">
              {/* Background Track */}
              <div
                aria-hidden="true"
                className="absolute top-[22px] left-[10%] right-[10%] h-[3px] rounded-full bg-elevated"
              />
              {/* Active Animated Fill */}
              <motion.div
                aria-hidden="true"
                animate={{ scaleX: progress }}
                transition={{ duration: 0.45, ease: STUDIO_EASE }}
                style={{ transformOrigin: 'left center' }}
                className="absolute top-[22px] left-[10%] w-[80%] h-[3px] rounded-full bg-accent"
              />

              {steps.map((step, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx <= activeIdx;
                return (
                  <button
                    key={step.number}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className="relative z-10 flex flex-col items-center gap-2.5 group focus-visible:outline-none"
                  >
                    <motion.span
                      animate={{
                        scale: isActive ? 1.12 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${
                        isActive
                          ? 'bg-accent text-accent-ink border-accent shadow-[0_0_0_6px_var(--accent-soft)]'
                          : isPassed
                          ? 'bg-accent-soft text-accent border-accent'
                          : 'bg-elevated text-ink-secondary border-line group-hover:border-accent/60'
                      }`}
                    >
                      {step.number}
                    </motion.span>
                    <span
                      className={`text-[11px] sm:text-sm font-semibold transition-colors ${
                        isActive ? 'text-accent' : 'text-ink-secondary group-hover:text-ink'
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Step Explanation */}
            <div className="mt-9 pt-7 hairline-t min-h-[82px] flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeStep.number}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: STUDIO_EASE }}
                  aria-live="polite"
                  className="max-w-2xl text-base sm:text-lg leading-relaxed text-ink"
                >
                  {activeStep.summary}
                </motion.p>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
