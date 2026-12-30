import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { STUDIO_EASE, cardPop, fadeUp, staggerContainer, viewportOnce } from '@/animations/motion';

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const activeProject = portfolioData.showcaseProjects[activeTab];

  // Preload project images so tab switches are instant with zero blank frame
  useEffect(() => {
    portfolioData.showcaseProjects.forEach((p) => {
      const img = new Image();
      img.src = p.image;
    });
  }, []);

  return (
    <section id="projects" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="pixels" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            02 · Selected Work
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            Product and technical projects
          </h2>
        </motion.div>

        {/* 3 Real Project Cards with Interactive Expandable Details */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {portfolioData.showcaseProjects.map((project) => {
            const isOpen = expandedSlug === project.slug;
            return (
              <motion.article key={project.slug} variants={cardPop} className="h-full">
                <SpotlightCard className="p-5 h-full flex flex-col">
                  {/* Real Screenshot Frame */}
                  <div
                    data-cursor="VIEW"
                    className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-elevated hairline-border mb-4 group"
                  >
                    <Link to={`/case-study/${project.slug}`} className="block h-full w-full">
                      <img
                        src={project.image}
                        alt={project.alt}
                        loading="lazy"
                        style={{ objectPosition: project.imagePosition }}
                        className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.06]"
                      />
                    </Link>
                  </div>

                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent mb-1.5">
                    {project.eyebrow}
                  </span>

                  <h3 className="text-lg font-bold leading-snug text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-mono text-ink-muted">{project.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  {/* Expandable Details */}
                  <div className="mt-4 pt-3 hairline-t">
                    <button
                      type="button"
                      onClick={() => setExpandedSlug(isOpen ? null : project.slug)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                    >
                      {project.isCaseStudy
                        ? isOpen
                          ? 'Hide case study'
                          : 'Read case study'
                        : isOpen
                        ? 'Hide technical details'
                        : 'Technical details'}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-250 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: STUDIO_EASE }}
                          className="overflow-hidden"
                        >
                          {project.caseDetails ? (
                            <div className="pt-3 space-y-2.5 text-xs leading-relaxed text-ink-secondary">
                              <div>
                                <p className="font-semibold text-accent">Problem</p>
                                <p>{project.caseDetails.problem}</p>
                              </div>
                              <div>
                                <p className="font-semibold text-accent">Solution</p>
                                <p>{project.caseDetails.solution}</p>
                              </div>
                              <div>
                                <p className="font-semibold text-accent">My contribution</p>
                                <p>{project.caseDetails.contribution}</p>
                              </div>
                              <div>
                                <p className="font-semibold text-accent">Outcome</p>
                                <p>{project.caseDetails.outcome}</p>
                              </div>
                            </div>
                          ) : (
                            <ul className="pt-3 space-y-1.5 text-xs leading-relaxed text-ink-secondary">
                              {project.bullets?.map((b) => (
                                <li key={b} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Card Footer CTAs */}
                  <div className="mt-auto pt-4 flex flex-wrap items-center gap-2.5">
                    <Link
                      to={`/case-study/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:text-accent transition-colors"
                    >
                      Full breakdown
                      <ArrowRight className="h-3.5 w-3.5 text-accent" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sheen ml-auto inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-ink"
                      >
                        Open live app
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Interactive Tabbed Project Showcase Stage */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 md:mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">
                Interactive Preview
              </span>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight heading-lavender">
                Project showcase
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Project showcase tabs"
              className="flex flex-wrap gap-2"
            >
              {portfolioData.showcaseProjects.map((project, idx) => {
                const isSelected = idx === activeTab;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(idx)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors hairline-border ${
                      isSelected
                        ? 'text-accent-ink border-accent'
                        : 'bg-surface text-ink-secondary hover:text-ink hover:border-accent/50'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="showcase-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{project.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <SpotlightCard className="p-5 sm:p-8 shadow-elevated">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.slug}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.34, ease: STUDIO_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
              >
                <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-2xl hairline-border bg-elevated group">
                  <img
                    src={activeProject.image}
                    alt={activeProject.alt}
                    loading="eager"
                    style={{ objectPosition: activeProject.imagePosition }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {activeProject.eyebrow}
                  </span>
                  <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight heading-lavender">
                    {activeProject.shortTitle}
                  </h4>
                  <p className="text-sm sm:text-[15.5px] leading-relaxed text-ink-secondary">
                    {activeProject.summary}
                  </p>

                  <ol className="pt-2 space-y-2">
                    {activeProject.steps.map((step, sIdx) => (
                      <motion.li
                        key={step}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + sIdx * 0.08, duration: 0.35, ease: STUDIO_EASE }}
                        className="flex items-center gap-3 rounded-lg bg-elevated hairline-border px-3.5 py-2 text-sm font-medium text-ink transition-transform duration-200 hover:translate-x-1.5 hover:border-accent/50"
                      >
                        <span className="font-mono text-[11px] text-accent">0{sIdx + 1}</span>
                        <span>{step}</span>
                      </motion.li>
                    ))}
                  </ol>

                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/case-study/${activeProject.slug}`}
                      className="btn-sheen inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-accent-ink"
                    >
                      Explore case study
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full hairline-border bg-elevated px-4 py-2.5 text-xs sm:text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
                      >
                        Live app
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
