export function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft border border-accent/30 text-accent font-extrabold text-[15px] tracking-tight transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
        CS
      </span>
      <span className="hidden sm:inline text-[15px] font-bold tracking-tight text-ink">
        Charitha<span className="text-accent ml-0.5">Sri</span>
      </span>
    </span>
  );
}
