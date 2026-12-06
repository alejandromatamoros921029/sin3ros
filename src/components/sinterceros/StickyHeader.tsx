import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { products } from "@/lib/sinterceros-data";
import { zones, type Zone } from "@/lib/demo/data";
import { demo, useDemo } from "@/lib/demo/store";
import { Search, SlidersHorizontal, MapPin, ClipboardList, Store, ShoppingBag, TrendingUp, Package, Tag, Sparkles, Award, Truck, MapPinned, ShieldCheck } from "lucide-react";
import { Logo } from "./Logo";

const placeholders = ["aceite", "harina", "pollo", "cerveza", "café", "arroz", "refrescos", "helados"];

const chips = [
  { Icon: TrendingUp, label: "Tendencias", active: true },
  { Icon: Package, label: "Mayoristas" },
  { Icon: Tag, label: "Ofertas" },
  { Icon: Sparkles, label: "Nuevos" },
  { Icon: Award, label: "Más vendidos" },
  { Icon: Truck, label: "Entrega" },
  { Icon: MapPinned, label: "Cerca de mí" },
  { Icon: ShieldCheck, label: "Verificados" },
];

export function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [idx, setIdx] = useState(0);
  const [q, setQ] = useState("");
  const { zone, list } = useDemo();
  const term = q.trim().toLowerCase();
  const results = term
    ? products.filter((p) => `${p.name} ${p.category} ${p.subcategory}`.toLowerCase().includes(term)).slice(0, 6)
    : [];
  useEffect(() => {
    if (term.length < 3 || results.length > 0) return;
    const t = setTimeout(() => demo.recordUnmet(term), 900);
    return () => clearTimeout(t);
  }, [term, results.length]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % placeholders.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_8px_24px_-16px_oklch(0.16_0.012_60_/_0.18)]"
          : "bg-background border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        {/* Row 1 — logo + utility */}
        <div
          className={[
            "grid grid-cols-[minmax(0,1fr)_auto] content-center items-center gap-x-2 sm:flex sm:justify-between sm:gap-3 transition-all duration-300",
            scrolled ? "h-12 sm:h-14" : "h-16 sm:h-20",
          ].join(" ")}
        >
          <Link to="/" className="row-start-1 min-w-0 justify-self-start shrink-0 sm:order-1">
            {/* Crop only the transparent PNG margins: artwork bounds are 500 × 124 at (33, 168). */}
            <span
              className={[
                "relative block aspect-[125/31] w-[90px] min-[375px]:w-[100px] overflow-hidden transition-all duration-300",
                scrolled ? "sm:w-[135px]" : "sm:w-[144px]",
              ].join(" ")}
            >
              <Logo className="absolute left-[-6.6%] top-[-135.483871%] h-auto w-[113.2%] max-w-none" />
            </span>
          </Link>

          <nav className="hidden lg:flex min-w-0 items-center gap-6 text-sm font-medium text-muted-foreground sm:order-2">
            <Link to="/" className="hover:text-foreground transition-colors">Mercado</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Mayoristas</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Ofertas</Link>
            <Link to="/" className="hover:text-foreground transition-colors">Categorías</Link>
          </nav>

            <label className="row-start-2 flex min-w-0 items-center gap-1 justify-self-start py-0.5 text-xs font-medium text-muted-foreground sm:order-3 sm:shrink-0 sm:px-2 sm:py-2">
              <MapPin className="size-3.5 shrink-0" />
              <span className="sr-only">Zona</span>
              <select
                aria-label="Zona"
                value={zone}
                onChange={(e) => demo.setZone(e.target.value as Zone)}
                className="min-w-0 w-[76px] truncate bg-transparent text-foreground outline-hidden sm:w-auto sm:max-w-none"
              >
                {zones.map((z) => <option key={z} value={z}>{z}</option>)}
              </select>
            </label>
          <div className="col-start-2 row-start-1 row-span-2 flex shrink-0 items-center gap-0.5 sm:order-4 sm:gap-1">
            <Link to="/solicitudes" aria-label="Mis solicitudes" className="size-9 shrink-0 grid place-items-center text-muted-foreground hover:text-foreground transition-colors">
              <ClipboardList className="size-[18px]" strokeWidth={1.75} />
            </Link>
            <Link to="/panel" aria-label="Panel del comercio" className="size-9 shrink-0 grid place-items-center text-muted-foreground hover:text-foreground transition-colors">
              <Store className="size-[18px]" strokeWidth={1.75} />
            </Link>
            <Link to="/mi-lista" className="ml-0.5 sm:ml-1 shrink-0 inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-foreground text-background px-2 min-[375px]:px-3 sm:px-4 py-2 text-xs font-semibold hover:bg-foreground/90 transition">
              <ShoppingBag className="size-3.5" strokeWidth={2} />
              <span>Mi lista</span>
              <span className="font-mono text-[10px] opacity-70" data-testid="list-count">{list.length}</span>
            </Link>
          </div>
        </div>

        {/* Row 2 — search + filters */}
        <div className={["pb-2 transition-all duration-300", scrolled ? "pt-0" : "pt-1 sm:pt-2"].join(" ")}>
          <div className="flex items-center gap-2">
            <div className="group relative flex-1">
              <div className="relative flex items-center rounded-2xl bg-card ring-1 ring-border focus-within:ring-foreground/30 focus-within:shadow-[0_12px_30px_-12px_oklch(0.16_0.012_60_/_0.18)] transition">
                <Search className="ml-3 sm:ml-4 size-[18px] text-muted-foreground" strokeWidth={1.75} />
                <div className="flex-1 relative">
                  <input
                    type="text"
                    aria-label="Buscar producto"
                    className={[
                      "w-full bg-transparent px-3 outline-none text-foreground placeholder:text-transparent transition-all duration-300",
                      scrolled ? "h-11 text-[15px]" : "h-13 sm:h-14 text-base",
                    ].join(" ")}
                    placeholder="."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                  />
                  {!q && <div className="pointer-events-none absolute inset-0 flex items-center px-3 text-[15px] sm:text-base text-muted-foreground/70">
                    <span className="truncate">
                      Buscar{" "}
                      <span key={idx} className="font-medium text-foreground inline-block animate-fade-up">
                        {placeholders[idx]}
                      </span>
                    </span>
                  </div>}
                </div>
                <button
                  aria-label="Buscar"
                  className="mr-1.5 my-1.5 inline-flex items-center gap-1.5 rounded-xl bg-foreground text-background px-3 sm:px-4 py-2 text-xs font-semibold hover:bg-coral transition-colors"
                >
                  <Search className="size-3.5" strokeWidth={2.25} />
                  <span className="hidden sm:inline">Buscar</span>
                </button>
              </div>
              {term && (
                <div className="absolute inset-x-0 top-full mt-1 z-50 rounded-2xl bg-card ring-1 ring-border shadow-lg overflow-hidden">
                  {results.length === 0 ? (
                    <p className="p-4 text-sm text-muted-foreground">Sin resultados para "{q}" en el catálogo demo. Lo registramos como búsqueda sin disponibilidad.</p>
                  ) : (
                    <ul>
                      {results.map((p) => (
                        <li key={p.slug}>
                          <Link to="/producto/$slug" params={{ slug: p.slug }} onClick={() => setQ("")} className="flex items-center gap-3 px-3 py-2 hover:bg-muted">
                            <img src={p.image} alt="" className="size-10 rounded-lg object-cover shrink-0" />
                            <span className="min-w-0 flex-1 truncate text-sm font-medium">{p.name}</span>
                            <span className="text-sm font-bold">${p.price.toFixed(2)}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
            <button
              aria-label="Filtros"
              className="shrink-0 size-11 sm:size-12 grid place-items-center rounded-2xl bg-card ring-1 ring-border text-foreground hover:ring-foreground/30 transition"
            >
              <SlidersHorizontal className="size-[18px]" strokeWidth={1.75} />
            </button>
          </div>

          {/* Filter chips */}
          <div className="-mx-3 sm:mx-0 mt-2 overflow-x-auto scrollbar-hide">
            <div className="flex gap-1.5 px-3 sm:px-0 w-max">
              {chips.map(({ Icon, label, active }) => (
                <button
                  key={label}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-all",
                    active
                      ? "bg-foreground text-background"
                      : "bg-card text-muted-foreground ring-1 ring-border hover:text-foreground hover:ring-foreground/30",
                  ].join(" ")}
                >
                  <Icon className="size-3.5" strokeWidth={1.75} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}