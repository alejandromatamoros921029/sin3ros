import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronLeft, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { TopNav } from "@/components/sinterceros/TopNav";
import { Ticker } from "@/components/sinterceros/Ticker";
import { Footer } from "@/components/sinterceros/Footer";
import { ProductCard } from "@/components/sinterceros/ProductCard";
import type { Business } from "@/lib/sinterceros-data";
import { findBusiness, products, verificationMeta } from "@/lib/sinterceros-data";

export const Route = createFileRoute("/negocio/$slug")({
  loader: ({ params }) => {
    const business = findBusiness(params.slug);
    if (!business) throw notFound();
    return { business };
  },
  component: BusinessPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold">Negocio no encontrado</h1>
        <Link to="/" className="mt-4 inline-block text-coral font-semibold">Volver al inicio</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center p-6 text-center">
      <p>{error.message}</p>
    </div>
  ),
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${(loaderData as { business: Business }).business.name} · Sinterceros` : "Negocio" },
    ],
  }),
});

function BusinessPage() {
  const { business } = Route.useLoaderData() as { business: Business };
  const v = verificationMeta[business.level];
  const businessProducts = products.filter((p) => p.business.slug === business.slug);

  return (
    <div className="min-h-screen bg-background">
      <Ticker />
      <TopNav />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Link to="/" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ChevronLeft className="size-4" /> Volver
        </Link>
      </section>

      {/* Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-4">
        <div className="relative h-44 sm:h-56 overflow-hidden rounded-3xl bg-gradient-to-br from-coral/30 via-amber/20 to-teal/20 ring-1 ring-border">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,oklch(0.63_0.21_30_/_0.3),transparent_50%)]" />
        </div>
        <div className="-mt-12 sm:-mt-16 mx-4 sm:mx-8 flex flex-wrap items-end gap-5 sm:gap-6">
          <div className="size-24 sm:size-32 rounded-3xl bg-card ring-4 ring-background grid place-items-center font-display text-4xl font-bold shadow-xl">
            {business.name.charAt(0)}
          </div>
          <div className="flex-1 pb-3">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{business.name}</h1>
              <span className={`inline-flex items-center gap-1.5 rounded-full bg-card ring-1 ring-border px-2.5 py-1 text-[11px] font-bold ${v.text}`}>
                <span className={`size-1.5 rounded-full ${v.dot}`} /> {v.label}
              </span>
            </div>
            <div className="mt-1.5 text-sm text-muted-foreground flex items-center gap-3 flex-wrap">
              <span className="flex items-center gap-1"><MapPin className="size-3.5" /> {business.city}</span>
              <span className="flex items-center gap-1"><Star className="size-3.5 fill-amber stroke-amber" /> {business.rating.toFixed(1)}</span>
              <span>· Responde en {business.responseTime}</span>
            </div>
          </div>
          <div className="flex gap-2 pb-3">
            <button className="rounded-xl bg-foreground text-background px-4 py-2.5 text-sm font-bold hover:bg-coral transition flex items-center gap-2">
              <MessageCircle className="size-4" /> Contactar
            </button>
            <button className="rounded-xl ring-1 ring-border px-3 py-2.5 text-sm font-bold flex items-center gap-2">
              <Phone className="size-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Stat value={business.productsCount.toLocaleString()} label="Productos publicados" />
        <Stat value={`${business.yearsActive}+`} label="Años en Tecopos" />
        <Stat value={`${business.rating.toFixed(1)}/5`} label="Valoración global" />
        <Stat value={business.responseTime} label="Tiempo de respuesta" />
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-coral">Catálogo</p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight">Productos del negocio</h2>
          </div>
        </div>
        {businessProducts.length === 0 ? (
          <p className="text-sm text-muted-foreground">Este negocio aún no tiene productos publicados.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {businessProducts.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-card ring-1 ring-border p-5">
      <div className="font-display text-2xl font-bold tracking-tight">{value}</div>
      <div className="mt-1 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">{label}</div>
    </div>
  );
}