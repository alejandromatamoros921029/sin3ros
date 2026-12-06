import { ArrowRight } from "lucide-react";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  cta = "Ver todo",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cta?: string;
}) {
  return (
    <div className="mb-4 sm:mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            {eyebrow}
          </p>
        )}
        <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
        {subtitle && <p className="mt-1 text-xs sm:text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <a
        href="#"
        className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-coral transition-colors group shrink-0"
      >
        {cta}
        <ArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
      </a>
    </div>
  );
}