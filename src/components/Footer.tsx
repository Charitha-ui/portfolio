import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, RotateCcw } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { SpotlightCard } from '@/components/SpotlightCard';
import { STUDIO_EASE, viewportOnce } from '@/animations/motion';

export function Footer({ onReplayIntro }: { onReplayIntro?: () => void }) {
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <footer id="contact" className="relative pt-14 pb-24 md:pt-20 md:pb-24">
      <div className="editorial-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: STUDIO_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left: Bold 2-word headline with subtle animated dotted-grid background */}
          <SpotlightCard className="lg:col-span-7 talk-dots p-8 sm:p-12 flex flex-col justify-between min-h-[280px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              Contact
            </span>
            <h2 className="mt-6 text-[clamp(3rem,6.5vw,5.4rem)] font-extrabold tracking-[-0.04em] leading-[0.98] heading-lavender">
              Let&apos;s talk
            </h2>
            <p className="mt-4 text-sm sm:text-base text-ink-secondary max-w-md">
              Open to Product Management internships, Associate PM roles, and UI/UX design collaborations.
            </p>
          </SpotlightCard>

          {/* Right: Direct contact details with soft ambient colour glow */}
          <SpotlightCard className="lg:col-span-5 relative p-7 sm:p-9 flex flex-col justify-between">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#B69AFF]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-10 -bottom-10 h-44 w-44 rounded-full bg-[#ff96be]/10 blur-3xl"
            />
            <div className="relative z-10 divide-y divide-line">
              <div className="pb-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                    Mail
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="editorial-underline mt-1 text-sm sm:text-base font-semibold text-ink hover:text-accent transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full hairline-border bg-elevated text-ink-secondary hover:text-accent hover:border-accent transition-colors"
                >
                  {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="py-4">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                  Phone
                </p>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  className="editorial-underline mt-1 text-sm sm:text-base font-semibold text-ink hover:text-accent transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </div>

              <div className="py-4">
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                  Campus
                </p>
                <p className="mt-1 text-sm sm:text-base font-medium text-ink">
                  {siteConfig.campus}
                </p>
              </div>
            </div>

            <div className="relative z-10 pt-5 hairline-t flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
              {[
                { label: 'LinkedIn', href: siteConfig.externalLinks.linkedin },
                { label: 'Behance', href: siteConfig.externalLinks.behance },
                { label: 'GitHub', href: siteConfig.externalLinks.github },
                { label: 'LeetCode', href: siteConfig.externalLinks.leetcode },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline inline-flex items-center gap-1 text-ink-secondary hover:text-accent transition-colors"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>

        <div className="mt-10 pt-6 hairline-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>© {year} {siteConfig.name}. Built with React, TypeScript &amp; Framer Motion.</p>
          <div className="flex items-center gap-5">
            {onReplayIntro && (
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
                  onReplayIntro();
                }}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent hover:text-ink transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Replay intro
              </button>
            )}
            <span className="font-mono text-[11px]">Product · UI/UX</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
