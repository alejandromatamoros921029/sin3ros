import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import {
  ChevronLeft,
  Heart,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { StickyHeader } from "@/components/sinterceros/StickyHeader";
import { ListControl } from "@/components/sinterceros/ListControl";
import { Footer } from "@/components/sinterceros/Footer";
import { ProductCard } from "@/components/sinterceros/ProductCard";
import type { Product } from "@/lib/sinterceros-data";
import {
  badgeMeta,
  findProduct,
  products,
  verificationMeta,
} from "@/lib/sinterceros-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/producto/$slug")({
  loader: ({ params }) => {
    const product = findProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold">Producto no encontrado</h1>
        <Link to="/" className="mt-4 inline-block text-coral font-semibold">Volver al inicio</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen grid place-items-center p-6 text-center">
        <div>
          <p className="font-semibold">No se pudo cargar el producto.</p>
          <p className="text-sm text-muted-foreground mt-1">{error.message}</p>
          <button onClick={() => { router.invalidate(); reset(); }} className="mt-4 rounded-md bg-foreground text-background px-4 py-2 text-sm">Reintentar</button>
        </div>
      </div>
    );
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.product.name} · Sinterceros` : "Producto · Sinterceros" },
      { name: "description", content: loaderData?.product ? `${loaderData.product.name} desde $${loaderData.product.price.toFixed(2)} en ${loaderData.product.business.name}.` : "Sinterceros" },
      { property: "og:image", content: loaderData?.product.image },
    ],
  }),
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const v = verificationMeta[product.business.level];
  const [qty, setQty] = useState(product.wholesale?.minQty ?? 1);
  const [activeImg, setActiveImg] = useState(0);
  const gallery = [product.image, product.image, product.image, product.image];
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6">
        <Link to="/" className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ChevronLeft className="size-4" />
          Volver al mercado
        </Link>
        <nav className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          {product.category} <span className="mx-1.5 opacity-50">/</span> {product.subcategory} <span className="mx-1.5 opacity-50">/</span> <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10 grid gap-10 lg:grid-cols-[1.05fr_1fr]">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-muted ring-1 ring-border">
            <img src={gallery[activeImg]} alt={product.name} className="size-full object-cover" />
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              {product.badges.map((b) => {
                const m = badgeMeta[b];
                const Icon = m.Icon;
                return (
                  <span key={b} className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold ${m.className}`}>
                    <Icon className="size-3" strokeWidth={2} /> {m.label}
                  </span>
                );
              })}
            </div>
            <div className="absolute top-4 right-4 flex gap-2">
              <button className="size-10 grid place-items-center rounded-full bg-background/90 backdrop-blur ring-1 ring-border hover:text-coral">
                <Heart className="size-4" />
              </button>
              <button className="size-10 grid place-items-center rounded-full bg-background/90 backdrop-blur ring-1 ring-border">
                <Share2 className="size-4" />
              </button>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`aspect-square overflow-hidden rounded-xl ring-1 transition ${i === activeImg ? "ring-foreground" : "ring-border hover:ring-foreground/40"}`}
              >
                <img src={g} alt="" className="size-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <span className={`size-2 rounded-full ${v.dot}`} />
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {product.business.name}
            </span>
            <span className={`text-[11px] font-bold ${v.text}`}>· {v.label}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="inline-flex items-center gap-1">
              <Star className="size-4 fill-amber stroke-amber" />
              <span className="font-bold">{product.rating.toFixed(1)}</span>
              <span className="text-muted-foreground">({product.reviews} reseñas)</span>
            </span>
            <span className="text-muted-foreground">·</span>
            <span className="font-mono text-xs text-muted-foreground">{product.searches.toLocaleString()} búsquedas</span>
          </div>

          <div className="mt-6 rounded-2xl bg-card ring-1 ring-border p-5">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold tracking-tight">${product.price.toFixed(2)}</span>
              {product.oldPrice && (
                <>
                  <span className="text-base text-muted-foreground line-through">${product.oldPrice.toFixed(2)}</span>
                  <span className="rounded-md bg-coral text-primary-foreground px-2 py-0.5 text-xs font-bold font-mono">-{discount}%</span>
                </>
              )}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">Precio por {product.unit.toLowerCase()}</div>

            {product.wholesale && (
              <div className="mt-4 rounded-xl bg-teal/8 ring-1 ring-teal/20 p-3">
                <div className="text-[10px] font-mono uppercase tracking-widest font-bold text-teal">Precio mayorista</div>
                <div className="mt-1 text-sm">
                  Desde <span className="font-bold">{product.wholesale.minQty} unidades</span> · ${product.wholesale.volumePrice.toFixed(2)} por u · Ahorras {product.wholesale.savingsPct}%
                </div>
              </div>
            )}

            <div className="mt-5 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">Disponibilidad</div>
                <div className="mt-1 flex items-center gap-1.5 text-sm font-semibold">
                  <span className="size-2 rounded-full bg-success" /> Disponible · {product.stock} unidades
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="size-9 grid place-items-center rounded-lg ring-1 ring-border">−</button>
                <span className="w-10 text-center font-display font-bold text-lg">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="size-9 grid place-items-center rounded-lg ring-1 ring-border">+</button>
              </div>
            </div>

            <ListControl slug={product.slug} qty={qty} />

            <div className="mt-4 grid grid-cols-3 gap-2 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5"><Truck className="size-3.5" /> Entrega 24-48 h</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="size-3.5" /> Garantía Tecopos</span>
              <span className="flex items-center gap-1.5"><MessageCircle className="size-3.5" /> Resp. {product.business.responseTime}</span>
            </div>
          </div>

          {/* Seller card */}
          <div className="mt-5 rounded-2xl bg-card ring-1 ring-border p-5 flex items-center gap-4">
            <div className="size-14 rounded-2xl bg-gradient-to-br from-coral/30 to-amber/30 grid place-items-center font-display font-bold text-lg">
              {product.business.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold truncate">{product.business.name}</h3>
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${v.text} bg-current/10 ring-1 ring-current/20`}>
                  <span className={v.text}>{v.label}</span>
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground flex items-center gap-2">
                <MapPin className="size-3" /> {product.business.city} · {product.business.productsCount} productos · {product.business.yearsActive} años en Tecopos
              </div>
            </div>
            <Link
              to="/negocio/$slug"
              params={{ slug: product.business.slug }}
              className="rounded-lg bg-foreground text-background px-3 py-2 text-xs font-bold hover:bg-coral transition"
            >
              Ver tienda
            </Link>
          </div>

          {/* Accordion */}
          <Accordion type="single" collapsible defaultValue="desc" className="mt-6">
            <AccordionItem value="desc">
              <AccordionTrigger className="font-display font-bold">Descripción</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                {product.name} ofrecido por {product.business.name}, uno de los proveedores con mejor desempeño del ecosistema Tecopos. Producto disponible para venta al detalle y mayorista, con entrega coordinada en {product.business.city} y zonas cercanas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="features">
              <AccordionTrigger className="font-display font-bold">Características</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Presentación: {product.unit}. Categoría: {product.category} · {product.subcategory}. Stock actual: {product.stock} unidades.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="delivery">
              <AccordionTrigger className="font-display font-bold">Entrega y garantías</AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground">
                Entrega estimada: 24-48 horas. Cambios y devoluciones cubiertos por la Garantía Tecopos durante 7 días.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Map placeholder */}
          <div className="mt-6 rounded-2xl bg-card ring-1 ring-border p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest font-bold text-muted-foreground">Ubicación</div>
                <div className="mt-1 font-semibold">{product.business.city} · 2.4 km cerca de ti</div>
              </div>
              <button className="rounded-lg bg-foreground text-background px-3 py-2 text-xs font-bold flex items-center gap-1.5">
                <MapPin className="size-3.5" /> Cómo llegar
              </button>
            </div>
            <div className="mt-4 aspect-[5/2] rounded-xl bg-gradient-to-br from-teal/15 via-muted to-blue-brand/10 ring-1 ring-border relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_50%,oklch(0.63_0.21_30_/_0.3),transparent_40%)]" />
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-4 rounded-full bg-coral ring-4 ring-coral/30 animate-pulse" />
              <span className="absolute bottom-3 right-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Mapa</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button className="rounded-xl ring-1 ring-border py-3 text-sm font-semibold flex items-center justify-center gap-2">
              <Phone className="size-4" /> Llamar
            </button>
            <button className="rounded-xl ring-1 ring-border py-3 text-sm font-semibold flex items-center justify-center gap-2">
              <MessageCircle className="size-4" /> Mensaje
            </button>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-20">
        <h2 className="font-display text-2xl font-bold tracking-tight mb-6">También te puede interesar</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      <Footer />
    </div>
  );
}