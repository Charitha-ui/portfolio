import { CheckCircle2, FileText, Globe, Layers, Search, Sparkles } from 'lucide-react';

/**
 * High-craft live UI mockup compositions for assets rendered natively in SVG/HTML
 * so they remain razor-sharp at every resolution and honor light/dark theming.
 */
export function EditorialVisual({
  variant,
  className = '',
}: {
  variant: 'researchmind' | 'mobile-flows';
  className?: string;
}) {
  if (variant === 'researchmind') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#151518] text-[#F2F0EB] p-5 sm:p-7 flex flex-col justify-between select-none ${className}`}
      >
        {/* Ambient architectural backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#A8A0CF]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-[#8EA89B]/10 blur-3xl"
        />

        {/* Workspace frame */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#A8A0CF]/20 text-[#C8C2E6]">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold tracking-tight text-white/90">
              ResearchMind
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-white/40 ml-1">
              · Multi-Agent Orchestrator
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-[#C8C2E6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8EA89B]" />
            Pipeline Active
          </span>
        </div>

        {/* Agent columns */}
        <div className="relative z-10 my-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            {
              icon: Search,
              agent: 'Retriever',
              role: 'Web Search',
              status: 'Done',
              bar: 'w-full',
              accent: 'text-[#8EA89B]',
            },
            {
              icon: Layers,
              agent: 'Extractor',
              role: 'Key Signals',
              status: 'Done',
              bar: 'w-full',
              accent: 'text-[#8EA89B]',
            },
            {
              icon: FileText,
              agent: 'Writer',
              role: 'Synthesis',
              status: 'Running',
              bar: 'w-3/4',
              accent: 'text-[#C8C2E6]',
            },
            {
              icon: CheckCircle2,
              agent: 'Critic',
              role: 'Evaluation',
              status: 'Queued',
              bar: 'w-1/4',
              accent: 'text-white/40',
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.agent}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <Icon className={`h-3.5 w-3.5 ${step.accent}`} />
                  <span className="font-mono text-[9px] uppercase tracking-wider text-white/45">
                    {step.status}
                  </span>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-white/90 leading-tight">
                    {step.agent}
                  </p>
                  <p className="text-[10px] text-white/45 mt-0.5">{step.role}</p>
                </div>
                <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden mt-1">
                  <div
                    className={`h-full rounded-full ${
                      step.status === 'Running' ? 'bg-[#A8A0CF]' : 'bg-[#8EA89B]/80'
                    } ${step.bar}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Structured report preview */}
        <div className="relative z-10 rounded-xl border border-white/10 bg-[#1E1E23]/90 p-3.5 flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex items-center gap-2">
              <Globe className="h-3 w-3 text-[#C8C2E6] shrink-0" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/55 truncate">
                Generated Research Brief · Streamlit Output
              </span>
            </div>
            <div className="h-2 w-4/5 rounded-full bg-white/15" />
            <div className="h-2 w-3/5 rounded-full bg-white/10" />
          </div>
          <div className="hidden sm:flex shrink-0 flex-col items-end gap-1 font-mono text-[10px] text-white/45">
            <span>LangChain</span>
            <span className="text-[#C8C2E6]">Mistral AI</span>
          </div>
        </div>
      </div>
    );
  }

  // mobile-flows editorial mockup
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#ECE9E1] dark:bg-[#1B1B20] p-5 sm:p-6 flex items-center justify-center gap-4 sm:gap-6 select-none ${className}`}
    >
      {/* Subtle architectural shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(102,95,140,0.12),transparent_60%)]"
      />

      {/* Left Phone */}
      <div className="relative z-10 w-[44%] max-w-[168px] -rotate-3 rounded-[22px] border border-black/10 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#121215] p-3 shadow-elevated transition-transform duration-500 group-hover:-rotate-1">
        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-black/10 dark:bg-white/15" />
        <p className="font-mono text-[8px] uppercase tracking-widest text-[#665F8C] dark:text-[#A8A0CF]">
          Step 01 · Welcome
        </p>
        <p className="mt-1 text-xs font-semibold leading-snug text-[#141413] dark:text-[#F2F0EB]">
          Plan calmer days with intent.
        </p>
        <div className="mt-3 space-y-1.5">
          <div className="rounded-lg bg-[#F2F0EA] dark:bg-white/5 px-2.5 py-2 flex items-center justify-between">
            <span className="text-[9px] font-medium text-[#141413] dark:text-white/85">
              Morning focus
            </span>
            <span className="h-2.5 w-2.5 rounded-full bg-[#665F8C] dark:bg-[#A8A0CF]" />
          </div>
          <div className="rounded-lg bg-[#F2F0EA]/70 dark:bg-white/[0.03] px-2.5 py-2 flex items-center justify-between">
            <span className="text-[9px] text-[#4A4845] dark:text-white/60">
              Deep reading
            </span>
            <span className="h-2.5 w-2.5 rounded-full border border-black/15 dark:border-white/20" />
          </div>
        </div>
        <div className="mt-3 rounded-full bg-[#141413] dark:bg-[#F2F0EB] py-1.5 text-center text-[9px] font-medium text-[#FAF9F6] dark:text-[#141413]">
          Continue
        </div>
      </div>

      {/* Right Phone */}
      <div className="relative z-10 w-[44%] max-w-[168px] translate-y-2 rotate-3 rounded-[22px] border border-black/10 dark:border-white/10 bg-[#FAF9F6] dark:bg-[#121215] p-3 shadow-elevated transition-transform duration-500 group-hover:rotate-1">
        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-black/10 dark:bg-white/15" />
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#141413] dark:text-[#F2F0EB]">
            Today
          </span>
          <span className="rounded-full bg-[#665F8C]/12 dark:bg-[#A8A0CF]/15 px-1.5 py-0.5 font-mono text-[8px] text-[#665F8C] dark:text-[#A8A0CF]">
            3 rituals
          </span>
        </div>
        <div className="mt-2.5 rounded-xl bg-[#141413] dark:bg-[#1E1E24] p-2.5 text-[#FAF9F6]">
          <p className="font-mono text-[8px] text-white/55">Active block</p>
          <p className="mt-0.5 text-[10px] font-medium">Product Discovery</p>
          <div className="mt-2 h-1 w-full rounded-full bg-white/15 overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-[#A8A0CF]" />
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          <div className="rounded-lg bg-[#F2F0EA] dark:bg-white/5 p-2">
            <p className="font-mono text-[7px] text-[#76736D] dark:text-white/45">Flow</p>
            <p className="mt-0.5 text-[9px] font-medium text-[#141413] dark:text-white/85">
              Low friction
            </p>
          </div>
          <div className="rounded-lg bg-[#F2F0EA] dark:bg-white/5 p-2">
            <p className="font-mono text-[7px] text-[#76736D] dark:text-white/45">State</p>
            <p className="mt-0.5 text-[9px] font-medium text-[#5C7066] dark:text-[#8EA89B]">
              Calm UI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
