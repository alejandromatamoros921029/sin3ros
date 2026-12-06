import { Link } from "@tanstack/react-router";
import { Star, MapPin, Plus, BadgeCheck } from "lucide-react";
import { type Product, badgeMeta, verificationMeta } from "@/lib/sinterceros-data";

export function ProductCard({ product, variant = "default" }: { product: Product; variant?: "default" | "compact" }) {
  const v = verificationMeta[product.business.level];
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discount = hasDiscount
    ? Math.round((1 - product.price / (product.oldPrice as number)) * 100)
    : 0;

  return (
    <Link
      to="/producto/$slug"
      params={{ slug: product.slug }}
      className="group flex flex-col bg-card rounded-2xl ring-1 ring-border p-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-20px_oklch(0.16_0.012_60_/_0.18)] hover:ring-foreground/15"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badges.slice(0, 1).map((b) => {
            const m = badgeMeta[b];
            const Icon = m.Icon;
            return (
              <span
                key={b}
                className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${m.className}`}
              >
                <Icon className="size-3" strokeWidth={2} />
                {m.label}
              </span>
            );
          })}
        </div>
        {hasDiscount && (
          <div className="absolute top-2 right-2 rounded-md bg-coral text-primary-foreground px-1.5 py-0.5 text-[10px] font-bold font-mono">
            −{discount}%
          </div>
        )}
        {product.deal && (
          <div className="absolute inset-x-2 bottom-2">
            <div className="rounded-md bg-foreground/80 px-2 py-1 text-[10px] font-medium text-background backdrop-blur-sm flex items-center justify-between">
              <span>Stock: {product.deal.stockLeft}</span>
              <span className="font-mono text-amber">{product.deal.soldPct}%</span>
            </div>
          </div>
        )}
      </div>

      <div className="px-1 pt-2.5 pb-1 flex flex-col flex-1">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-foreground">
            ${product.price.toFixed(2)}
          </span>
          {hasDiscount && (
            <span className="text-[11px] text-muted-foreground line-through">
              ${product.oldPrice?.toFixed(2)}
            </span>
          )}
          {!hasDiscount && (
            <span className="text-[10.5px] text-muted-foreground">/ {product.unit.toLowerCase()}</span>
          )}
        </div>

        <h3 className="mt-1 text-[13.5px] sm:text-[14px] font-medium leading-snug text-foreground line-clamp-2">
          {product.name}
        </h3>

        {product.wholesale && (
          <div className="mt-1 text-[10.5px] font-semibold text-teal">
            Mín. {product.wholesale.minQty} · ${product.wholesale.volumePrice.toFixed(2)}/u
          </div>
        )}

        <div className="mt-1.5 flex items-center gap-1 min-w-0">
          <BadgeCheck className={`size-3 shrink-0 ${v.text}`} strokeWidth={2} />
          <span className="text-[11px] text-muted-foreground truncate">
            {product.business.name}
          </span>
        </div>

        {variant !== "compact" && (
          <div className="mt-auto pt-2 flex items-center justify-between">
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground min-w-0">
              <Star className="size-3 fill-foreground stroke-foreground" />
              <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
              <span className="hidden xs:inline">({product.reviews})</span>
              <span className="mx-0.5">·</span>
              <MapPin className="size-3" strokeWidth={1.75} />
              <span className="truncate">{product.business.city}</span>
            </div>
            <span className="size-7 grid place-items-center rounded-full bg-foreground text-background transition-colors group-hover:bg-coral shrink-0">
              <Plus className="size-3.5" strokeWidth={2.25} />
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}