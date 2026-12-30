import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { caseStudies, getCaseStudyBySlug } from '@/data/caseStudies';
import { EditorialVisual } from '@/components/EditorialVisual';
import { CaseStudyDiagram } from '@/components/CaseStudyDiagrams';
import { EDITORIAL_EASE, fadeUp, staggerContainer, viewportOnce } from '@/animations/motion';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;

  useEffect(() => {
    if (study) {
      document.title = `${study.title} — Boora Charitha Sri`;
    }
    return () => {
      document.title = 'Boora Charitha Sri — Product Management & UI/UX Design';
    };
  }, [study]);

  if (!study) {
    return (
      <main className="min-h-[80svh] flex items-center justify-center pt-28 pb-20">
        <div className="editorial-container text-center max-w-lg">
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Not Found</p>
          <h1 className="mt-4 text-3xl font-semibold text-ink">Case study not found.</h1>
          <p className="mt-3 text-sm text-ink-secondary">
            This case study URL doesn&apos;t match an available project.
          </p>
          <Link
            to="/#product"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Product Work
          </Link>
        </div>
      </main>
    );
  }

  const currentIdx = caseStudies.findIndex((c) => c.slug === study.slug);
  const nextStudy = caseStudies[(currentIdx + 1) % caseStudies.length];

  return (
    <main className="pt-28 pb-24 md:pt-36 md:pb-32">
      <article className="editorial-container">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <Link
            to="/#product"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Product Case Studies
          </Link>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Case Study {study.index} / 0{caseStudies.length}
          </span>
        </motion.div>

        {/* Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="max-w-4xl"
        >
          <span className="inline-flex rounded-full bg-accent-soft px-3.5 py-1 font-mono text-[11px] font-medium text-accent">
            {study.category}
          </span>

          <h1 className="mt-5 text-3xl sm:text-5xl md:text-[54px] font-semibold tracking-[-0.035em] leading-[1.08] text-ink">
            {study.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-[1.7] text-ink-secondary max-w-3xl">
            {study.cardSummary}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 hairline-y">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">Role</p>
              <p className="mt-1 text-sm font-medium text-ink">{study.role}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">Tools</p>
              <p className="mt-1 text-sm font-medium text-ink">{study.tools.join(', ')}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                Evidence Policy
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                Qualitative &amp; conceptual scope
              </p>
            </div>
          </div>
        </motion.header>

        {/* Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12, ease: EDITORIAL_EASE }}
          className="mt-10 rounded-[24px] hairline-border overflow-hidden bg-surface shadow-elevated aspect-[16/9]"
        >
          {study.visualVariant ? (
            <EditorialVisual variant={study.visualVariant} />
          ) : (
            <img
              src={study.coverImage}
              alt={study.coverAlt}
              className="h-full w-full object-cover"
            />
          )}
        </motion.div>

        {/* Case Study Body Sections */}
        <div className="mt-16 md:mt-20 space-y-16 md:space-y-20 max-w-5xl mx-auto">
          {/* 01 Problem Statement */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                01 · Problem Statement
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                What needed solving
              </h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-base sm:text-[17px] leading-[1.8] text-ink-secondary">
                {study.problemStatement}
              </p>
            </div>
          </motion.section>

          {/* 02 Target Users & 03 Pain Points */}
          <motion.section
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            <motion.div variants={fadeUp} className="md:col-span-6 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                02 · Target Users
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Who this serves</h2>
              <div className="space-y-3 pt-2">
                {study.targetUsers.map((user) => (
                  <div
                    key={user.group}
                    className="rounded-2xl hairline-border bg-elevated p-5"
                  >
                    <p className="text-sm font-semibold text-ink">{user.group}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {user.context}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="md:col-span-6 space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                03 · User Pain Points
              </span>
              <h2 className="text-2xl font-semibold tracking-tight text-ink">Where friction lives</h2>
              <ul className="space-y-3 pt-2">
                {study.userPainPoints.map((pain) => (
                  <li
                    key={pain}
                    className="rounded-2xl hairline-border bg-surface/65 p-5 flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    <span>{pain}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.section>

          {/* 04 Research & Insights */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              04 · Research &amp; Insights
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-6">
              Discovering the core opportunities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {study.researchInsights.map((insight, idx) => (
                <div
                  key={insight.title}
                  className="rounded-editorial hairline-border bg-elevated p-6"
                >
                  <span className="font-mono text-[11px] text-ink-muted">
                    Insight 0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-ink">{insight.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {insight.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 05 Product Approach */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            <div className="md:col-span-4">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                05 · Product Approach
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                How decisions were framed
              </h2>
            </div>
            <div className="md:col-span-8 space-y-3">
              {study.productApproach.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-xl bg-surface/65 hairline-border px-5 py-4 text-sm sm:text-[15px] leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-1" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 06 Feature Prioritization */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  06 · Feature Prioritization
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  {study.featurePrioritization.framework}
                </h2>
              </div>
              <p className="max-w-md text-xs sm:text-sm text-ink-secondary">
                {study.featurePrioritization.note}
              </p>
            </div>

            {study.featurePrioritization.moscow ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {study.featurePrioritization.moscow.map((tier) => (
                  <div
                    key={tier.tier}
                    className={`rounded-editorial hairline-border p-6 ${
                      tier.tier === 'Must Have'
                        ? 'bg-elevated border-accent/35 shadow-soft'
                        : 'bg-surface/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="text-base font-semibold text-ink">{tier.tier}</h3>
                      {tier.tier === 'Must Have' && (
                        <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-accent">
                          MVP Core
                        </span>
                      )}
                    </div>
                    <ul className="space-y-2 mb-4">
                      {tier.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-ink-secondary"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="pt-3 hairline-t text-xs text-ink-muted">{tier.rationale}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {study.featurePrioritization.stages?.map((stage) => (
                  <div
                    key={stage.label}
                    className="rounded-editorial hairline-border bg-elevated p-6"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {stage.label}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-ink">{stage.scope}</p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{stage.focus}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.section>

          {/* 07 Solution & Architectural Diagram */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t space-y-8"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                07 · Solution
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                Bringing clarity into the workflow
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary max-w-3xl">
                {study.solution.overview}
              </p>
            </div>

            <CaseStudyDiagram type={study.diagramType} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {study.solution.capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl hairline-border bg-elevated p-5"
                >
                  <h3 className="text-sm font-semibold text-ink">{cap.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* 08 Design / Development Process Timeline */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              08 · Design &amp; Development Process
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink mb-6">
              End-to-end execution timeline
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {study.processTimeline.map((stage) => (
                <div
                  key={stage.phase}
                  className="rounded-2xl hairline-border bg-surface/65 p-5"
                >
                  <span className="font-mono text-[11px] text-accent">{stage.phase}</span>
                  <h3 className="mt-2 text-sm font-semibold text-ink">{stage.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Success Metrics (Defined, NOT fabricated outcomes) & Risks */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            <div className={study.risksAndMitigations ? 'md:col-span-6' : 'md:col-span-12'}>
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                Defined Success Metrics
              </span>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink mb-2">
                How success would be evaluated
              </h2>
              <p className="text-xs text-ink-muted mb-5">
                Target evaluation criteria defined during scoping — no fabricated post-launch results.
              </p>
              <div className="space-y-3">
                {study.successMetrics.map((m) => (
                  <div
                    key={m.metric}
                    className="rounded-2xl hairline-border bg-elevated p-4"
                  >
                    <p className="text-sm font-semibold text-ink">{m.metric}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{m.purpose}</p>
                  </div>
                ))}
              </div>
            </div>

            {study.risksAndMitigations && (
              <div className="md:col-span-6">
                <span className="font-mono text-xs uppercase tracking-widest text-accent">
                  Product Risks &amp; Mitigations
                </span>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink mb-2">
                  Edge cases anticipated early
                </h2>
                <p className="text-xs text-ink-muted mb-5">
                  Identified during PRD framing and acceptance criteria documentation.
                </p>
                <div className="space-y-3">
                  {study.risksAndMitigations.map((item) => (
                    <div
                      key={item.risk}
                      className="rounded-2xl hairline-border bg-surface/65 p-4"
                    >
                      <div className="flex items-start gap-2">
                        <ShieldAlert className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <p className="text-sm font-medium text-ink">{item.risk}</p>
                      </div>
                      <p className="mt-1.5 pl-6 text-xs leading-relaxed text-ink-secondary">
                        Mitigation: {item.mitigation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.section>

          {/* 09 Key Learnings & 10 Future Improvements */}
          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div className="rounded-editorial hairline-border bg-elevated p-7">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                09 · Key Learnings
              </span>
              <h2 className="mt-2 text-xl font-semibold text-ink mb-4">
                What this project taught me
              </h2>
              <ul className="space-y-3">
                {study.keyLearnings.map((learning) => (
                  <li
                    key={learning}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{learning}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-editorial hairline-border bg-surface/65 p-7">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">
                10 · Future Improvements
              </span>
              <h2 className="mt-2 text-xl font-semibold text-ink mb-4">
                Where this could go next
              </h2>
              <ul className="space-y-3">
                {study.futureImprovements.map((next) => (
                  <li
                    key={next}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted" />
                    <span>{next}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.section>

          {/* Next Case Study Navigation */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="pt-12 hairline-t"
          >
            <Link
              to={`/case-study/${nextStudy.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[24px] hairline-border bg-elevated p-7 sm:p-9 transition-all duration-300 hover:border-line-strong hover:shadow-elevated"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-ink-muted">
                  Next Case Study · {nextStudy.index}
                </p>
                <p className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
                  {nextStudy.title}
                </p>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-canvas transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </motion.div>
        </div>
      </article>
    </main>
  );
}
