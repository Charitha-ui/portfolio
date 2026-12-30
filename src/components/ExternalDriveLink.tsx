import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, Check, FolderOpen, X } from 'lucide-react';
import { isConfiguredDriveUrl, siteConfig } from '@/config/siteConfig';
import { EDITORIAL_EASE } from '@/animations/motion';

interface ExternalDriveLinkProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

export function ExternalDriveLink({
  children,
  className = '',
  ariaLabel,
}: ExternalDriveLinkProps) {
  const driveUrl = siteConfig.externalLinks.googleDriveDesigns;
  const isReady = isConfiguredDriveUrl(driveUrl);
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyPath = async () => {
    try {
      await navigator.clipboard.writeText('src/config/siteConfig.ts');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  if (isReady) {
    return (
      <a
        href={driveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </button>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="drive-config-title"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-editorial bg-elevated hairline-border p-6 md:p-7 shadow-elevated text-left"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close dialog"
                className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full hairline-border text-ink-muted hover:text-ink transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <FolderOpen className="h-5 w-5" strokeWidth={1.75} />
              </div>

              <h3
                id="drive-config-title"
                className="text-lg font-semibold tracking-tight text-ink"
              >
                External Design Archive Ready to Connect
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                All 30+ UI/UX designs are meant to open in a new tab from a single Google Drive
                folder link. Replace the placeholder{' '}
                <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-xs text-ink">
                  [INSERT GOOGLE DRIVE FOLDER LINK]
                </code>{' '}
                inside the config file below.
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-surface hairline-border px-3.5 py-2.5">
                <code className="font-mono text-xs text-ink truncate">
                  src/config/siteConfig.ts
                </code>
                <button
                  type="button"
                  onClick={handleCopyPath}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-elevated hairline-border px-2.5 py-1 text-xs font-medium text-ink hover:border-line-strong transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={siteConfig.externalLinks.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline"
                >
                  View Behance profile meanwhile
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full bg-ink px-4 py-2 text-xs font-medium text-canvas hover:opacity-90 transition-opacity"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
