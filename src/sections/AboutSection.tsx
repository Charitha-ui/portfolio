import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { cardPop, fadeUp, staggerContainer, viewportOnce } from '@/animations/motion';

export function AboutSection() {
  return (
    <section id="about" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="galaxy" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-8"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            01 · Introduction
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            About me
          </h2>
        </motion.div>

        {/* Neat, clean single paragraph summary card right at the beginning */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SpotlightCard className="p-7 sm:p-9">
            <p className="text-[16px] sm:text-[17.5px] leading-[1.82] text-ink-secondary max-w-[78ch]">
              {portfolioData.aboutParagraph}
            </p>
          </SpotlightCard>
        </motion.div>

        {/* Clean 4-column animated impact strip */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch"
        >
          {portfolioData.stats.map((stat) => (
            <motion.div key={stat.label} variants={cardPop} className="h-full">
              <SpotlightCard className="p-5 sm:p-6 h-full flex flex-col justify-between">
                <p className="text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] heading-lavender leading-none">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <div className="mt-3">
                  <p className="text-sm font-bold text-ink">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{stat.detail}</p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
