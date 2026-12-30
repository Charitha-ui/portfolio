import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { portfolioData } from '@/data/portfolio';
import { STUDIO_EASE, lineReveal } from '@/animations/motion';

export function HeroSection() {
  const [backdropIdx, setBackdropIdx] = useState(0);
  const current = portfolioData.heroBackdrops[backdropIdx];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-12 md:pt-28 md:pb-16 overflow-x-clip"
    >
      <div className="editorial-container">
        {/* Framed Editorial Portrait Stage featuring her REAL studio photos */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, ease: STUDIO_EASE }}
          className="relative overflow-hidden rounded-[28px] hairline-border bg-surface shadow-elevated"
        >
          {/* Desktop / Tablet: Full-bleed studio photo with text left & portrait right */}
          <div className="relative hidden md:block aspect-[1672/941] max-h-[640px] w-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={current.image}
                alt={`Boora Charitha Sri — ${current.label} studio portrait`}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.55, ease: STUDIO_EASE }}
                className="absolute inset-0 h-full w-full object-cover object-[74%_24%]"
              />
            </AnimatePresence>

            {/* Guaranteed left-side legibility scrim for all 4 studio backdrops */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(92deg, rgba(11,10,16,0.9) 0%, rgba(11,10,16,0.72) 38%, rgba(11,10,16,0.22) 60%, rgba(11,10,16,0) 78%)',
              }}
            />

            {/* Left Editorial Content */}
            <div className="relative z-10 flex h-full flex-col justify-between p-10 lg:p-14 max-w-[600px] text-[#F6F4FA]">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: STUDIO_EASE }}
                className="flex items-center gap-2.5"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0B0A10]/55 border border-white/15 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {siteConfig.availability}
                </span>
              </motion.div>

              <div className="space-y-5 my-auto">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B69AFF]">
                  Product Management · UI/UX Design
                </p>

                <h1 className="text-[clamp(2.5rem,4.8vw,4.3rem)] font-extrabold leading-[1.03] tracking-[-0.036em] text-[#F6F4FA]">
                  <span className="block overflow-hidden pb-1">
                    <motion.span
                      className="block"
                      variants={lineReveal}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: 0.16 }}
                    >
                      Boora
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden pb-1">
                    <motion.span
                      className="block text-[#B69AFF]"
                      variants={lineReveal}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: 0.25 }}
                    >
                      Charitha Sri
                    </motion.span>
                  </span>
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.34, ease: STUDIO_EASE }}
                  className="max-w-[44ch] text-base leading-[1.68] text-[#E4E0EE]"
                >
                  {portfolioData.heroSummary}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.42, ease: STUDIO_EASE }}
                  className="pt-2 flex flex-wrap items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => scrollTo('projects')}
                    className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-[#B69AFF] px-5 py-3 text-sm font-semibold text-[#0B0A10]"
                  >
                    <span>View projects</span>
                    <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollTo('designs')}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#0B0A10]/60 backdrop-blur-md px-5 py-3 text-sm font-semibold text-[#F6F4FA] hover:border-[#B69AFF] hover:text-[#B69AFF] transition-colors"
                  >
                    Explore designs
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a
                    href={siteConfig.primaryResumePath}
                    download="Boora_Charitha_Sri_Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-[#E4E0EE] hover:text-[#B69AFF] transition-colors"
                  >
                    <Download className="h-4 w-4 text-[#B69AFF]" />
                    Resume
                  </a>
                </motion.div>
              </div>

              {/* Interactive Portrait Backdrop Switcher */}
              <div className="flex items-center gap-3 pt-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B4AFC2]">
                  Backdrop
                </span>
                <div className="flex items-center gap-2 rounded-full bg-[#0B0A10]/55 border border-white/15 backdrop-blur-md px-2.5 py-1.5">
                  {portfolioData.heroBackdrops.map((b, idx) => {
                    const isActive = idx === backdropIdx;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBackdropIdx(idx)}
                        aria-label={`Switch studio portrait backdrop to ${b.label}`}
                        title={b.label}
                        className={`h-4 w-4 rounded-full transition-all duration-250 ${
                          isActive
                            ? 'ring-2 ring-[#B69AFF] ring-offset-2 ring-offset-[#0B0A10] scale-110'
                            : 'opacity-70 hover:opacity-100 hover:scale-105'
                        }`}
                        style={{ backgroundColor: b.swatch }}
                      />
                    );
                  })}
                </div>
                <span className="text-[11px] font-mono text-[#B4AFC2] hidden lg:inline">
                  {current.label}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile: Clean Stacked Portrait + Card (Zero clipping, full face visibility!) */}
          <div className="md:hidden flex flex-col">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={current.image}
                alt={`Boora Charitha Sri — ${current.label} studio portrait`}
                className="h-full w-full object-cover object-[76%_22%]"
              />
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#0B0A10]/65 border border-white/15 backdrop-blur-md px-2.5 py-1.5">
                {portfolioData.heroBackdrops.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBackdropIdx(idx)}
                    aria-label={`Backdrop ${b.label}`}
                    className={`h-3.5 w-3.5 rounded-full ${
                      idx === backdropIdx ? 'ring-2 ring-[#B69AFF] scale-110' : 'opacity-70'
                    }`}
                    style={{ backgroundColor: b.swatch }}
                  />
                ))}
              </div>
            </div>

            <div className="p-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft border border-accent/25 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                PM · UI/UX Design
              </span>

              <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-ink">
                Boora <span className="heading-lavender block">Charitha Sri</span>
              </h1>

              <p className="text-sm leading-relaxed text-ink-secondary">
                {portfolioData.heroSummary}
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="btn-sheen inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-accent-ink"
                >
                  View projects
                  <ArrowDownRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('designs')}
                  className="inline-flex items-center gap-1.5 rounded-full hairline-border bg-elevated px-4 py-2.5 text-xs font-semibold text-ink"
                >
                  Explore designs
                </button>
                <a
                  href={siteConfig.primaryResumePath}
                  download="Boora_Charitha_Sri_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full hairline-border px-4 py-2.5 text-xs font-medium text-ink-secondary"
                >
                  <Download className="h-3.5 w-3.5 text-accent" />
                  Resume
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
