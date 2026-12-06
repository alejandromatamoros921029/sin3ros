import { Activity, ArrowUpRight } from "lucide-react";
import { marketInsights } from "@/lib/sinterceros-data";

const toneMap = {
  coral: { bar: "bg-coral", text: "text-coral" },
  teal: { bar: "bg-teal", text: "text-teal" },
  amber: { bar: "bg-amber", text: "text-amber" },
  blue: { bar: "bg-blue-brand", text: "text-blue-brand" },
};

export function MarketIntelligence() {
  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 py-10 sm:py-16">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl bg-card ring-1 ring-border p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Activity className="size-4 text-coral" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-foreground">
                Inteligencia Comercial · Sinterceros Insight
              </p>
            </div>
            <span className="hidden sm:inline font-mono text-[10px] text-muted-foreground">
              Actualizado hace 4 min
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight max-w-xl">
            El mercado se mueve hacia el{" "}
            <span className="text-coral italic font-serif font-medium">consumo mayorista</span>.
          </h3>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {marketInsights.map((m) => {
              const t = toneMap[m.tone];
              return (
                <div key={m.label} className="rounded-2xl bg-background ring-1 ring-border p-4">
                  <div className="text-[10.5px] font-medium uppercase tracking-wide text-muted-foreground">
                    {m.label}
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-1.5">
                    <span className="font-display text-2xl font-bold tracking-tight">{m.delta}</span>
                    <ArrowUpRight className={`size-3.5 ${t.text}`} />
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">{m.note}</div>
                  <div className="mt-3 h-1 w-full rounded-full bg-muted overflow-hidden">
                    <div className={`h-1 rounded-full ${t.bar}`} style={{ width: `${50 + Math.random() * 45}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4">
          <InsightCard tone="coral" eyebrow="Urgente" title="La harina aumentó 42% sus búsquedas esta semana." cta="Ver harinas disponibles" />
          <InsightCard tone="amber" eyebrow="Tendencia" title="El pollo es el producto más vendido en tu zona." cta="Explorar carnes" />
          <InsightCard tone="teal" eyebrow="Mayorista" title="Los aceites dominan las ventas mayoristas." cta="Ver mayoristas" />
        </div>
      </div>
    </section>
  );
}

function InsightCard({
  tone,
  eyebrow,
  title,
  cta,
}: {
  tone: "coral" | "amber" | "teal";
  eyebrow: string;
  title: string;
  cta: string;
}) {
  const map = {
    coral: "bg-coral/8 ring-coral/20 text-coral",
    amber: "bg-amber/10 ring-amber/25 text-amber",
    teal: "bg-teal/8 ring-teal/20 text-teal",
  };
  return (
    <div className={`rounded-2xl ring-1 p-5 ${map[tone]}`}>
      <div className="font-mono text-[10px] font-bold uppercase tracking-widest">{eyebrow}</div>
      <p className="mt-2 text-sm font-semibold text-foreground leading-snug">{title}</p>
      <button className={`mt-4 inline-flex items-center gap-1 text-xs font-bold ${map[tone].split(" ")[2]} hover:underline`}>
        {cta} <ArrowUpRight className="size-3.5" />
      </button>
    </div>
  );
}