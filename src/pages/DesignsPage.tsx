import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, FolderOpen } from 'lucide-react';
import {
  designCategories,
  designChallengeNote,
  designPreviews,
  type DesignCategoryFilter,
} from '@/data/designs';
import { ExternalDriveLink } from '@/components/ExternalDriveLink';
import { EditorialVisual } from '@/components/EditorialVisual';
import { EDITORIAL_EASE } from '@/animations/motion';

export function DesignsPage() {
  const [filter, setFilter] = useState<DesignCategoryFilter>('All');

  useEffect(() => {
    document.title = 'Designs Gallery — Boora Charitha Sri';
    return () => {
      document.title = 'Boora Charitha Sri — Product Management & UI/UX Design';
    };
  }, []);

  const filtered =
    filter === 'All'
      ? designPreviews
      : designPreviews.filter((item) => item.category === filter);

  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="editorial-container">
        <div className="mb-8">
          <Link
            to="/#designs"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12"
        >
          <div className="lg:col-span-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              UI/UX Designs Gallery
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl md:text-[54px] font-semibold tracking-[-0.036em] leading-[1.08] text-ink">
              Designing Experiences That Feel{' '}
              <span className="font-editorial italic font-normal text-[1.12em] text-accent">
                Effortless.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-ink-secondary">
              A curated selection of preview works organized separately from the core application.
              Click any preview or the button below to explore all 30+ UI/UX designs in my
              external Google Drive folder.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <ExternalDriveLink className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas shadow-soft hover:opacity-90 transition-opacity">
              <FolderOpen className="h-4 w-4" />
              Explore All 30+ Designs
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </ExternalDriveLink>
          </div>
        </motion.div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter designs by category"
          className="flex flex-wrap items-center gap-2 mb-10 pb-6 hairline-b"
        >
          {designCategories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(cat)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-canvas'
                    : 'hairline-border bg-elevated text-ink-secondary hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="designs-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Curated Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((item) => (
              <ExternalDriveLink
                key={item.id}
                ariaLabel={`Open ${item.title} inside full Google Drive archive`}
                className="group block w-full text-left rounded-[24px] hairline-border bg-elevated overflow-hidden shadow-soft transition-all duration-500 hover:border-line-strong hover:shadow-elevated hover:-translate-y-0.5"
              >
                <div
                  data-cursor="DRIVE"
                  className="relative aspect-[16/10] overflow-hidden bg-surface"
                >
                  {item.visualVariant ? (
                    <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover:scale-[1.03]">
                      <EditorialVisual variant={item.visualVariant} />
                    </div>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.05]"
                    />
                  )}
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full glass-nav hairline-border text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {item.index} · {item.category}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {item.tools.join(' · ')}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.subtitle}
                  </p>
                  <p className="mt-4 pt-4 hairline-t text-xs font-mono text-ink-muted flex items-center justify-between">
                    <span>{item.context}</span>
                    <span className="text-accent">Open Drive Folder ↗</span>
                  </p>
                </div>
              </ExternalDriveLink>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Practice & External Archive Callout */}
        <div className="mt-14 rounded-[24px] hairline-border bg-surface/65 p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Complete Archive
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
              30+ UI/UX Explorations, Wireframes &amp; Creatives
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {designChallengeNote.description} Rather than duplicating large design files inside
              this app, the entire collection is linked directly to Google Drive in a single
              configurable variable.
            </p>
          </div>
          <ExternalDriveLink className="shrink-0 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas hover:opacity-90 transition-opacity">
            <FolderOpen className="h-4 w-4" />
            Explore All 30+ Designs
            <ArrowUpRight className="h-4 w-4" />
          </ExternalDriveLink>
        </div>
      </div>
    </main>
  );
}
