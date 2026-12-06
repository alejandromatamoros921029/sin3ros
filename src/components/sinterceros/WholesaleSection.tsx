import { Package, TrendingDown, ShieldCheck } from "lucide-react";
import { products, verificationMeta } from "@/lib/sinterceros-data";
import { Link } from "@tanstack/react-router";

export function WholesaleSection() {
  const items = products.filter((p) => p.wholesale).slice(0, 3);
  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 pb-10 sm:pb-16">
      <div className="grid gap-6 md:grid-cols-[1.1fr_2fr]">
        <div className="rounded-3xl bg-foreground text-background p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-teal/30 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-background/80">
              <Package className="size-3" /> B2B Marketplace
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Compra al por mayor. Vende sin intermediarios.
            </h2>
            <p className="mt-4 text-sm text-background/70 max-w-sm">
              Cientos de distribuidores verificados por Tecopos publican sus mejores precios por volumen.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              <Stat icon={<TrendingDown className="size-3.5" />} value="-18%" label="Ahorro promedio" />
              <Stat icon={<Package className="size-3.5" />} value="1.2k" label="SKUs B2B" />
              <Stat icon={<ShieldCheck className="size-3.5" />} value="100%" label="Verificados" />
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          {items.map((p) => {
            const v = verificationMeta[p.business.level];
            return (
              <Link
                key={p.slug}
                to="/producto/$slug"
                params={{ slug: p.slug }}
                className="group flex items-center gap-4 sm:gap-5 rounded-2xl bg-card ring-1 ring-border p-3 hover:ring-foreground/15 transition-all"
              >
                <div className="size-20 sm:size-24 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <img src={p.image} alt={p.name} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`size-1.5 rounded-full ${v.dot}`} />
                    <span className="text-[10.5px] font-medium uppercase tracking-wide text-muted-foreground truncate">
                      {p.business.name}
                    </span>
                  </div>
                  <h3 className="mt-1 text-[15px] font-semibold leading-snug truncate">{p.name}</h3>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                    <span className="font-display text-lg font-bold">${p.wholesale?.volumePrice.toFixed(2)}</span>
                    <span className="text-[11px] text-muted-foreground">por unidad</span>
                    <span className="text-[11px] font-semibold text-teal uppercase tracking-wide">
                      Mín. {p.wholesale?.minQty} u · Ahorras {p.wholesale?.savingsPct}%
                    </span>
                  </div>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-1">
                  <span className="rounded-md bg-foreground text-background px-2.5 py-1 text-[11px] font-bold uppercase">Cotizar</span>
                  <span className="font-mono text-[10px] text-muted-foreground">Entrega 24-48h</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-background/5 ring-1 ring-background/10 p-3">
      <div className="flex items-center gap-1.5 text-background/60">{icon}</div>
      <div className="mt-1.5 font-display text-xl font-bold text-amber">{value}</div>
      <div className="text-[9.5px] font-mono uppercase tracking-widest text-background/50 mt-0.5">{label}</div>
    </div>
  );
}