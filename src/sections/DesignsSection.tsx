import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2, LayoutGrid } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { fadeUp, viewportOnce } from '@/animations/motion';

export function DesignsSection() {
  return (
    <section id="designs" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="indigo-ink" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-8"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            05 · Interface &amp; Visual Work
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            Design gallery
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SpotlightCard className="p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-ink">
                See my interface and visual design work.
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                Browse curated UI/UX screens, wireframes, design systems, and brand creatives
                across Behance and my GitHub design repository.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={siteConfig.externalLinks.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink"
              >
                <span>Explore designs on Behance</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={siteConfig.externalLinks.designRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full hairline-border bg-elevated px-5 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <FolderGit2 className="h-4 w-4 text-accent" />
                Design repo on GitHub
              </a>

              <Link
                to="/designs"
                className="inline-flex items-center gap-1.5 rounded-full hairline-border px-4 py-3 text-sm font-medium text-ink-secondary hover:text-accent hover:border-accent transition-colors"
              >
                <LayoutGrid className="h-4 w-4" />
                Gallery
              </Link>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
