import { motion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { SpotlightCard } from '@/components/SpotlightCard';
import { SectionCanvasBg } from '@/components/SectionCanvasBg';
import { cardPop, fadeUp, staggerContainer, viewportOnce } from '@/animations/motion';

export function EducationSection() {
  const { education, certifications } = portfolioData;

  return (
    <section id="education" className="relative isolate overflow-hidden py-16 md:py-24">
      <SectionCanvasBg variant="blue-smoke" />
      <div className="editorial-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-10"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            07 · Academic Background
          </span>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] heading-lavender">
            Education
          </h2>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SpotlightCard className="p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-ink">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-sm text-ink-secondary">{education.degree}</p>
                </div>
              </div>
              <div className="md:col-span-3 md:text-center font-mono text-sm text-ink-secondary">
                {education.period}
              </div>
              <div className="md:col-span-2 md:text-right">
                <span className="text-2xl font-extrabold heading-lavender">{education.cgpa}</span>
                <p className="font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                  CGPA
                </p>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Certifications with REAL Google Drive links */}
        <h3 className="mt-12 mb-5 text-xl font-bold text-ink">Certifications</h3>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.name} variants={cardPop} className="h-full">
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full"
              >
                <SpotlightCard className="p-5 h-full min-h-[96px] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-ink group-hover:text-accent transition-colors leading-snug">
                      {cert.name}
                    </p>
                    <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wider text-ink-muted">
                      View Certificate
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </SpotlightCard>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
