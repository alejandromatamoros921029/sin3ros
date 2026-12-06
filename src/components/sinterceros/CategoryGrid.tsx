import { categories } from "@/lib/sinterceros-data";
import { SectionHeader } from "./SectionHeader";

const accentMap: Record<string, string> = {
  coral: "from-coral/15 to-coral/0 ring-coral/15",
  amber: "from-amber/20 to-amber/0 ring-amber/20",
  teal: "from-teal/15 to-teal/0 ring-teal/15",
  blue: "from-blue-brand/15 to-blue-brand/0 ring-blue-brand/15",
};

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 py-10 sm:py-16">
      <SectionHeader
        title="Explora por categoría"
        subtitle="Todo organizado para encontrar lo que necesitas, rápido"
      />
      <div className="grid gap-2 sm:gap-3 grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const Icon = c.icon;
          return (
          <a
            key={c.name}
            href="#"
            className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ring-1 p-4 sm:p-6 transition-all hover:-translate-y-0.5 ${accentMap[c.accent]}`}
          >
            <div className="flex items-start justify-between">
              <span className="size-10 grid place-items-center rounded-xl bg-background/70 backdrop-blur ring-1 ring-border text-foreground">
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {c.count.toLocaleString()}
              </span>
            </div>
            <h3 className="mt-4 sm:mt-6 font-display text-lg sm:text-2xl font-bold tracking-tight">{c.name}</h3>
            <div className="mt-2 hidden sm:flex flex-wrap gap-1.5">
              {c.subs.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-background/70 backdrop-blur px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground ring-1 ring-border"
                >
                  {s}
                </span>
              ))}
            </div>
          </a>
          );
        })}
      </div>
    </section>
  );
}