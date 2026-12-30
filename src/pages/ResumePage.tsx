import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, ExternalLink, FileText, Eye, FileCode2 } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';
import { profileData } from '@/data/profile';
import { experienceData } from '@/data/experience';
import { caseStudies } from '@/data/caseStudies';
import { skillGroups } from '@/data/skills';
import { EDITORIAL_EASE } from '@/animations/motion';

export function ResumePage() {
  const [selectedId, setSelectedId] = useState<'pm-full' | 'pm-program'>('pm-full');
  const [viewMode, setViewMode] = useState<'formatted' | 'pdf'>('formatted');
  const activeResume =
    siteConfig.resumes.find((r) => r.id === selectedId) ?? siteConfig.resumes[0];

  useEffect(() => {
    document.title = 'Resume — Boora Charitha Sri';
    return () => {
      document.title = 'Boora Charitha Sri — Product Management & UI/UX Design';
    };
  }, []);

  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="editorial-container">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              Resume Document
            </span>
            <h1 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.034em] text-ink">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary">
              {activeResume.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={activeResume.path}
              download={activeResume.downloadName}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas shadow-soft hover:opacity-90 transition-opacity"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
            <a
              href={activeResume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full hairline-border bg-elevated px-5 py-3 text-sm font-medium text-ink hover:border-line-strong transition-colors"
            >
              <ExternalLink className="h-4 w-4 text-ink-muted" />
              Open in New Tab
            </a>
          </div>
        </motion.div>

        {/* Version Switcher & Preview Mode */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {siteConfig.resumes.map((doc) => {
              const isActive = doc.id === selectedId;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setSelectedId(doc.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-ink text-canvas'
                      : 'hairline-border bg-elevated text-ink-secondary hover:text-ink'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  {doc.label} ({doc.pages} {doc.pages === 1 ? 'pg' : 'pgs'})
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center rounded-full hairline-border bg-elevated p-1">
            <button
              type="button"
              onClick={() => setViewMode('formatted')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'formatted'
                  ? 'bg-surface text-ink shadow-soft'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Readable Sheet
            </button>
            <button
              type="button"
              onClick={() => setViewMode('pdf')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                viewMode === 'pdf'
                  ? 'bg-surface text-ink shadow-soft'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              <FileCode2 className="h-3.5 w-3.5" />
              Embedded PDF
            </button>
          </div>
        </div>

        {/* Viewer Surface */}
        {viewMode === 'formatted' ? (
          <div className="rounded-[24px] hairline-border bg-surface/70 p-4 sm:p-8 shadow-elevated">
            <div className="mx-auto max-w-4xl rounded-2xl bg-white text-[#181817] border border-black/10 p-6 sm:p-10 md:p-12 shadow-sm space-y-8">
              {/* Document Header */}
              <div className="border-b border-black/12 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase text-[#141413]">
                    {siteConfig.name}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-neutral-600">
                    {siteConfig.location} · {siteConfig.phone} ·{' '}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="underline decoration-neutral-300 hover:text-black"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] font-medium text-neutral-600">
                  <a
                    href={siteConfig.externalLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-neutral-100 px-3 py-1 hover:bg-neutral-200 transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={siteConfig.externalLinks.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-neutral-100 px-3 py-1 hover:bg-neutral-200 transition-colors"
                  >
                    Behance ↗
                  </a>
                  <a
                    href={siteConfig.externalLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-neutral-100 px-3 py-1 hover:bg-neutral-200 transition-colors"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>

              {/* Summary */}
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#665F8C] mb-2">
                  Professional Summary
                </p>
                <p className="text-sm leading-relaxed text-neutral-700">
                  Product-focused Computer Science (Artificial Intelligence) undergraduate with
                  hands-on experience in product development, UI/UX design, and cross-functional
                  collaboration through a UI/UX Design Internship at Mobizo. Skilled in product
                  discovery, user research, requirements gathering, feature prioritization, MVP
                  scoping, stakeholder management, and project execution. Mentored 300+ students
                  through interactive design sessions and coordinated events and hackathons engaging
                  1,600+ participants.
                </p>
              </div>

              {/* Education */}
              <div className="pt-5 border-t border-black/10">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#665F8C] mb-2">
                  Education
                </p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-neutral-900">
                    {profileData.education.institution}
                  </p>
                  <span className="font-mono text-xs text-neutral-500">
                    {profileData.education.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 mt-0.5">
                  {profileData.education.degree}
                  {selectedId === 'pm-full' ? ` · CGPA: ${profileData.education.cgpa}` : ''}
                </p>
              </div>

              {/* Experience */}
              <div className="pt-5 border-t border-black/10 space-y-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#665F8C]">
                  Experience &amp; Leadership
                </p>
                {experienceData.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-neutral-900">
                        {exp.role}{' '}
                        <span className="font-normal text-neutral-600">| {exp.organization}</span>
                      </p>
                      <span className="font-mono text-[11px] text-neutral-500">{exp.period}</span>
                    </div>
                    <ul className="mt-2 space-y-1.5 list-disc list-inside text-xs sm:text-[13px] leading-relaxed text-neutral-700">
                      {exp.highlights.slice(0, selectedId === 'pm-program' ? 2 : 4).map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Projects */}
              <div className="pt-5 border-t border-black/10 space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#665F8C]">
                  Product &amp; Technical Projects
                </p>
                {caseStudies.map((study) => (
                  <div key={study.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        to={`/case-study/${study.slug}`}
                        className="text-sm font-semibold text-neutral-900 hover:text-[#665F8C] transition-colors"
                      >
                        {study.title}
                      </Link>
                      <span className="font-mono text-[11px] text-neutral-500">
                        {study.tools.join(', ')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-neutral-700">
                      {study.cardSummary}
                    </p>
                  </div>
                ))}
              </div>

              {/* Skills & Certifications */}
              <div className="pt-5 border-t border-black/10 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#665F8C] mb-2">
                    Core Skills
                  </p>
                  <div className="space-y-2 text-xs leading-relaxed text-neutral-700">
                    {skillGroups.slice(0, 4).map((g) => (
                      <p key={g.id}>
                        <span className="font-semibold text-neutral-900">{g.title}: </span>
                        {g.items.slice(0, 6).join(', ')}
                      </p>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#665F8C] mb-2">
                    Achievements &amp; Certifications
                  </p>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-700 list-disc list-inside">
                    <li>Led “Decode Design” session for 300+ participants.</li>
                    <li>Google Study Jams — GDG awards and prizes.</li>
                    <li>LeetCode 100 Days Badge — 2026.</li>
                    {profileData.certifications.map((c) => (
                      <li key={c.name}>
                        {c.name} ({c.issuer})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[24px] hairline-border bg-surface/70 p-3 sm:p-5 shadow-elevated">
            <div className="mb-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
              <span>
                Showing embedded PDF: <code className="font-mono text-ink">{activeResume.downloadName}</code>
              </span>
              <a
                href={activeResume.path}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:underline"
              >
                Blank preview? Open PDF in a new tab ↗
              </a>
            </div>
            <iframe
              key={activeResume.path}
              src={`${activeResume.path}#view=FitH`}
              title={activeResume.label}
              className="w-full h-[78vh] min-h-[540px] rounded-2xl bg-white border border-black/10"
            />
          </div>
        )}
      </div>
    </main>
  );
}
