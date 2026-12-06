import { Link } from "@tanstack/react-router";
import { ArrowDownRight, FlaskConical, Flame } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { findProduct } from "@/lib/sinterceros-data";
import { branches, findBranch, offers, presentationsFor, TREND_MIN_SIGNAL, zoneSignals } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { LocalOffers } from "./LocalOffers";

type Card = { key: string; slug: string; title: string; price: number; prev?: number; note: string };

function Rail({ title, Icon, items, empty }: { title: string; Icon: LucideIcon; items: Card[]; empty: string }) {
  return (
    <div className="mb-6">
      <h2 className="mb-2 flex items-center gap-1.5 font-display text-lg sm:text-xl font-bold tracking-tight">
        <Icon className="size-4 text-coral" strokeWidth={2} /> {title}
      </h2>
      {items.length === 0 ? (
        <p className="rounded-xl bg-card ring-1 ring-border p-4 text-sm text-muted-foreground">{empty}</p>
      ) : (
        <div className="-mx-3 sm:mx-0 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2.5 px-3 sm:px-0 w-max">
            {items.map((c) => {
              const p = findProduct(c.slug);
              if (!p) return null;
              return (
                <Link key={c.key} to="/producto/$slug" params={{ slug: c.slug }} className="w-40 sm:w-48 shrink-0 rounded-2xl bg-card ring-1 ring-border p-2 hover:ring-foreground/20 transition">
                  <img src={p.image} alt={p.name} loading="lazy" className="aspect-square w-full rounded-xl object-cover bg-muted" />
                  <div className="px-1 pt-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-lg font-bold">${c.price.toFixed(2)}</span>
                      {c.prev !== undefined && <span className="text-[11px] text-muted-foreground line-through">${c.prev.toFixed(2)}</span>}
                    </div>
                    <p className="text-[13px] font-medium leading-snug line-clamp-2">{c.title}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground truncate">{c.note}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

const presLabel = (slug: string, pres: string) => presentationsFor(slug).find((x) => x.id === pres)?.label ?? "";

export function SignalsSection() {
  const { zone } = useDemo();
  const name = (slug: string) => findProduct(slug)?.name ?? slug;
  const cheapest = (slug: string) => offers.filter((x) => x.slug === slug && x.stock > 0).sort((a, b) => a.price - b.price)[0];

  const trending: Card[] = Object.entries(zoneSignals[zone])
    .filter(([, n]) => n >= TREND_MIN_SIGNAL)
    .sort((a, b) => b[1] - a[1])
    .flatMap(([slug, n]) => {
      const c = cheapest(slug);
      return c ? [{ key: slug, slug, title: name(slug), price: c.price, note: `${n} búsquedas/vistas esta semana` }] : [];
    });
  const drops: Card[] = offers
    .filter((x) => x.stock > 0 && x.prevPrice !== undefined && x.prevPrice > x.price)
    .map((x) => ({
      key: `d-${x.branchId}-${x.slug}-${x.pres}`, slug: x.slug, title: `${name(x.slug)} · ${presLabel(x.slug, x.pres)}`, price: x.price,
      ...(x.prevPrice !== undefined ? { prev: x.prevPrice } : {}),
      note: findBranch(x.branchId)?.name ?? "",
    }));

  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 pt-2 pb-6">
      <div className="mb-4 flex items-start gap-2 rounded-xl bg-amber/10 ring-1 ring-amber/30 px-3 py-2 text-xs">
        <FlaskConical className="size-4 shrink-0 text-amber" />
        <p className="min-w-0">
          <strong>Demostración.</strong> Precios, existencias, sucursales y señales son ficticios ({branches.length} sucursales demo). Zona: <strong>{zone}</strong>.
        </p>
      </div>
      <LocalOffers />
      <Rail title={`En tendencia en ${zone}`} Icon={Flame} items={trending} empty="Aún no hay señal suficiente en esta zona." />
      <Rail title="Bajó de precio" Icon={ArrowDownRight} items={drops} empty="Sin bajadas de precio hoy." />
    </section>
  );
}
