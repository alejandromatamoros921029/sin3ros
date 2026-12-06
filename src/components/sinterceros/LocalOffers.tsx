import { Link } from "@tanstack/react-router";
import { Clock3, MapPin, Package, Store, Truck } from "lucide-react";
import { DEMO_OFFER_NOW, findBranch, localOfferGroups, presentationsFor, type Offer } from "@/lib/demo/data";
import { useDemo } from "@/lib/demo/store";
import { findProduct } from "@/lib/sinterceros-data";

const dateFormat = new Intl.DateTimeFormat("es", {
  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  timeZone: "America/Havana", hour12: false,
});

function OfferCard({ offer, kind }: { offer: Offer; kind: "limited" | "lowStock" }) {
  const product = findProduct(offer.slug);
  const branch = findBranch(offer.branchId);
  if (!product || !branch) return null;
  const presentation = presentationsFor(offer.slug).find((p) => p.id === offer.pres)?.label ?? "Unidad";
  return (
    <Link
      to="/producto/$slug" params={{ slug: offer.slug }}
      className="group min-w-0 rounded-lg border border-border bg-card overflow-hidden transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <div className="aspect-[5/4] overflow-hidden bg-muted">
        <img src={product.image} alt={product.name} loading="eager" className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" />
      </div>
      <div className="p-2.5 sm:p-3">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-display text-xl font-bold text-foreground">${offer.price.toFixed(2)}</span>
          {offer.prevPrice !== undefined && offer.prevPrice > offer.price && (
            <del className="text-xs text-muted-foreground"><span className="sr-only">Precio anterior: </span>${offer.prevPrice.toFixed(2)}</del>
          )}
        </div>
        <h4 className="mt-1 min-h-10 text-sm font-semibold leading-5 line-clamp-2">{product.name}</h4>
        <p className="mt-1 text-xs text-muted-foreground">{presentation}</p>
        <p className="mt-2 min-h-8 text-[11px] leading-4 text-muted-foreground">{branch.name}</p>
        <div className="mt-2 border-t border-border pt-2 text-[11px] font-medium leading-4">
          {kind === "limited" ? (
            <p>Hasta <time dateTime={offer.validUntil}>{dateFormat.format(new Date(offer.validUntil))}</time><span className="block text-muted-foreground">Vencimiento simulado</span></p>
          ) : (
            <p>{offer.stock} × {presentation}<span className="block text-muted-foreground">Existencias demo</span></p>
          )}
        </div>
      </div>
    </Link>
  );
}

export function LocalOffers() {
  const { zone } = useDemo();
  const { limited, lowStock } = localOfferGroups(zone);
  return (
    <section aria-labelledby="local-offers-title" className="mb-7 min-w-0">
      <ul className="grid grid-cols-3 gap-2 border-y border-border bg-amber/5 py-3 text-[11px] sm:text-xs">
        {[
          { Icon: Store, label: "Comercios de tu zona" },
          { Icon: Package, label: "Recoge en el local" },
          { Icon: Truck, label: "Domicilio según cobertura" },
        ].map(({ Icon, label }) => (
          <li key={label} className="flex min-w-0 flex-col items-center gap-1.5 px-1 text-center sm:flex-row sm:justify-center sm:gap-2">
            <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
      <div className="my-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
        <h2 id="local-offers-title" className="font-display text-xl font-bold sm:text-2xl">Ofertas locales</h2>
        <span className="flex shrink-0 items-center gap-1 text-xs font-medium"><MapPin aria-hidden="true" className="size-3.5" />{zone}</span>
        <p className="col-span-2 text-[11px] text-muted-foreground">Ofertas vigentes en tu zona · Reloj demo: {dateFormat.format(new Date(DEMO_OFFER_NOW))} de 2026</p>
      </div>
      <div className="grid min-w-0 gap-6 lg:grid-cols-2 lg:gap-8">
        {([
          { kind: "limited", title: "Ofertas por tiempo limitado", Icon: Clock3, items: limited, accent: "border-coral/30 bg-coral/5", empty: "No hay ofertas próximas a vencer en esta zona demo. Puedes consultar las últimas unidades o cambiar de zona." },
          { kind: "lowStock", title: "Últimas unidades", Icon: Package, items: lowStock, accent: "border-teal/30 bg-teal/5", empty: "No hay ofertas con 10 o menos presentaciones disponibles en esta zona demo. Prueba otra zona." },
        ] as const).map(({ kind, title, Icon, items, accent, empty }) => (
          <section key={kind} aria-labelledby={`offers-${kind}`} className="min-w-0">
            <div className={`mb-3 flex min-w-0 items-center gap-2 rounded-lg border-l-2 px-3 py-2.5 ${accent}`}>
              <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
              <h3 id={`offers-${kind}`} className="min-w-0 text-sm font-semibold sm:text-base">{title}</h3>
            </div>
            {items.length ? (
              <div role="region" aria-label={title} tabIndex={0} className="grid min-w-0 grid-flow-col auto-cols-[calc((100%-0.75rem)/2)] gap-3 overflow-x-auto pb-1 sm:auto-cols-[calc((100%-1.5rem)/3)] focus-visible:outline-2 focus-visible:outline-ring">
                {items.map((offer) => <OfferCard key={`${offer.branchId}-${offer.slug}-${offer.pres}`} offer={offer} kind={kind} />)}
              </div>
            ) : <p className="py-6 text-sm text-muted-foreground" role="status">{empty}</p>}
          </section>
        ))}
      </div>
    </section>
  );
}