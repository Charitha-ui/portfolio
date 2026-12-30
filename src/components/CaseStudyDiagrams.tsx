import { ArrowRight, CheckCircle2, FileText, Globe, Layers, Search, Sparkles, Upload } from 'lucide-react';

export function CaseStudyDiagram({ type }: { type: 'food' | 'visora' | 'researchmind' }) {
  if (type === 'food') {
    const steps = [
      { label: 'User Signals', detail: 'Dietary rules · Budget · Past habits' },
      { label: 'Intent Filter', detail: 'Quick meal · Comfort · Discover new' },
      { label: 'AI Ranking', detail: 'Personalized dish-level matches' },
      { label: 'Reason Tag', detail: 'Clear explanation builds trust' },
      { label: 'Selection', detail: 'Reduced decision fatigue' },
    ];
    return (
      <div className="rounded-editorial bg-surface hairline-border p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            System Flow · Personalized Food Discovery
          </span>
          <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
            Conceptual Architecture
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {steps.map((step, idx) => (
            <div key={step.label} className="relative flex items-center gap-3 md:block">
              <div className="w-full rounded-2xl bg-elevated hairline-border p-4 h-full transition-colors hover:border-line-strong">
                <span className="font-mono text-[11px] text-accent">0{idx + 1}</span>
                <p className="mt-2 text-sm font-semibold text-ink">{step.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{step.detail}</p>
              </div>
              {idx < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 h-4 w-4 text-ink-muted bg-surface rounded-full"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'visora') {
    const stages = [
      {
        icon: Upload,
        step: '01',
        title: 'Personal Image Upload',
        detail: 'User uploads a clear personal photo through a guided, low-friction prompt.',
      },
      {
        icon: Layers,
        step: '02',
        title: 'Outfit Selection',
        detail: 'Browse and select garments to preview without switching across screens.',
      },
      {
        icon: Sparkles,
        step: '03',
        title: 'AI Visualization',
        detail: 'Platform generates the outfit preview directly on the uploaded personal image.',
      },
    ];
    return (
      <div className="rounded-editorial bg-surface hairline-border p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            Core Journey · Three-Step Try-On Workflow
          </span>
          <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
            Emergent · VS Code
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.step}
                className="rounded-2xl bg-elevated hairline-border p-5 transition-colors hover:border-line-strong"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span className="font-mono text-xs text-ink-muted">{stage.step}</span>
                </div>
                <p className="text-sm font-semibold text-ink">{stage.title}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{stage.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // researchmind
  const agents = [
    {
      icon: Globe,
      name: 'Web Search Agent',
      task: 'Retrieves relevant topic sources across the web.',
    },
    {
      icon: Search,
      name: 'Extraction Agent',
      task: 'Distills raw pages into clean, usable facts and themes.',
    },
    {
      icon: FileText,
      name: 'Report Agent',
      task: 'Synthesizes findings into structured, readable briefings.',
    },
    {
      icon: CheckCircle2,
      name: 'Critique Agent',
      task: 'Evaluates clarity, structure, and completeness of output.',
    },
  ];

  return (
    <div className="rounded-editorial bg-surface hairline-border p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
          Multi-Agent Orchestration · LangChain + Mistral AI
        </span>
        <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] text-accent">
          Streamlit Live Status
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {agents.map((agent, idx) => {
          const Icon = agent.icon;
          return (
            <div
              key={agent.name}
              className="relative rounded-2xl bg-elevated hairline-border p-5 transition-colors hover:border-line-strong"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-[11px] text-ink-muted">Agent 0{idx + 1}</span>
              </div>
              <p className="text-sm font-semibold text-ink">{agent.name}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">{agent.task}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-4 rounded-xl bg-elevated/70 hairline-border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
        <span>Real-time progress tracking keeps every stage visible to the user.</span>
        <span className="font-mono text-[11px] text-accent">Query → Agents → Structured Report</span>
      </div>
    </div>
  );
}
