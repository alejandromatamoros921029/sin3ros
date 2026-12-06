import { useEffect, useState } from "react";
import { products } from "@/lib/sinterceros-data";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./SectionHeader";
import { Tag } from "lucide-react";

function useCountdown() {
  const [t, setT] = useState({ h: 4, m: 22, s: 15 });
  useEffect(() => {
    const id = setInterval(() => {
      setT((p) => {
        let { h, m, s } = p;
        s -= 1;
        if (s < 0) { s = 59; m -= 1; }
        if (m < 0) { m = 59; h -= 1; }
        if (h < 0) { h = 23; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function Pad({ n }: { n: number }) {
  return <span>{n.toString().padStart(2, "0")}</span>;
}

export function DealsSection() {
  const items = products.filter((p) => p.deal).slice(0, 3);
  const t = useCountdown();
  return (
    <section className="bg-foreground text-background py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-background/60 flex items-center gap-1.5">
              <Tag className="size-3" strokeWidth={2} /> Ofertas relámpago
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-3xl font-bold tracking-tight">
              Ofertas del día
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-background/60">Stock limitado · Precios que se acaban hoy</p>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <span className="text-[10px] uppercase tracking-widest text-background/50">Termina en</span>
            <div className="flex items-center gap-1 text-amber font-bold text-lg">
              <span className="rounded-md bg-background/10 px-2 py-1"><Pad n={t.h} /></span>
              <span>:</span>
              <span className="rounded-md bg-background/10 px-2 py-1"><Pad n={t.m} /></span>
              <span>:</span>
              <span className="rounded-md bg-background/10 px-2 py-1 text-coral"><Pad n={t.s} /></span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <div key={p.slug} className="bg-background rounded-2xl p-1 ring-1 ring-background/5">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Re-export for SectionHeader users to keep imports tidy
export { SectionHeader };