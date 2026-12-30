import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { cardPop, fadeUp, staggerContainer, viewportOnce } from '@/animations/motion';

export function SkillsSection() {
  return (
    <section id="skills" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="galaxy" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            06 · Capabilities
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            Skills
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-6 gap-5 items-stretch"
        >
          {portfolioData.skills.map((group, idx) => {
            const spanClass = idx < 3 ? 'md:col-span-2' : 'md:col-span-3';
            return (
              <motion.div key={group.id} variants={cardPop} className={`${spanClass} h-full`}>
                <SpotlightCard className="p-6 h-full flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-bold heading-lavender">{group.title}</h3>
                    <span className="font-mono text-[10.5px] text-ink-muted">0{idx + 1}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-secondary mb-5">
                    {group.description}
                  </p>
                  <div className="mt-auto pt-4 hairline-t flex flex-wrap gap-2">
                    {group.tags.map((tag) => (
                      <span
                        key={tag}
                        className="pill-hover rounded-full hairline-border bg-elevated px-3 py-1 text-xs font-medium text-ink-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
