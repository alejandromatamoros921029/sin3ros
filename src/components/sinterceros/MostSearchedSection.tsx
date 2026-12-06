import { Link } from "@tanstack/react-router";
import { products } from "@/lib/sinterceros-data";
import { SectionHeader } from "./SectionHeader";
import { TrendingUp, Search } from "lucide-react";

export function MostSearchedSection() {
  const items = [...products].sort((a, b) => b.searches - a.searches).slice(0, 6);
  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 py-10 sm:py-16">
      <SectionHeader
        title="Más buscados"
        subtitle="El pulso real del mercado local · Actualizado cada hora"
      />
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p, i) => (
          <Link
            key={p.slug}
            to="/producto/$slug"
            params={{ slug: p.slug }}
            className="group flex items-center gap-4 rounded-2xl bg-card ring-1 ring-border p-3 hover:ring-foreground/15 transition-all"
          >
            <span className="size-8 grid place-items-center rounded-lg bg-muted font-mono text-xs font-bold text-muted-foreground">
              #{i + 1}
            </span>
            <div className="size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
              <img src={p.image} alt={p.name} className="size-full object-cover" loading="lazy" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold truncate">{p.name}</h3>
              <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Search className="size-3" />
                  <span className="font-mono font-semibold text-foreground">{p.searches.toLocaleString()}</span> búsquedas
                </span>
                <span className="flex items-center gap-1 text-success">
                  <TrendingUp className="size-3" />
                  +{(8 + i * 6)}%
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}