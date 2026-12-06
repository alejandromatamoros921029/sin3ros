import { useEffect, useState } from "react";
import { Search, Sparkles } from "lucide-react";

const rotating = ["aceite", "harina", "pollo", "cerveza", "café", "helados", "arroz", "refrescos"];

const chips = [
  { icon: "🔥", label: "Tendencias", active: true },
  { icon: "📦", label: "Mayoristas" },
  { icon: "💸", label: "Ofertas" },
  { icon: "🆕", label: "Nuevos" },
  { icon: "⭐", label: "Más vendidos" },
  { icon: "🚚", label: "Entrega disponible" },
  { icon: "📍", label: "Cerca de mí" },
  { icon: "🏆", label: "Verificados" },
];

export function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % rotating.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative px-4 sm:px-6 pt-16 sm:pt-24 pb-12 sm:pb-16 overflow-hidden">
      <div className="absolute inset-x-0 top-10 -z-10 mx-auto h-72 max-w-3xl rounded-full bg-coral/10 blur-3xl" />
      <div className="mx-auto max-w-4xl text-center">
        <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
          <Sparkles className="size-3 text-coral" />
          El Google de los productos locales · Ecosistema Tecopos
        </div>
        <h1 className="animate-fade-up [animation-delay:80ms] mt-6 font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl md:text-7xl">
          Encuentra cualquier producto
          <br className="hidden sm:block" />{" "}
          <span className="text-muted-foreground">en menos de 10 segundos.</span>
        </h1>
        <p className="animate-fade-up [animation-delay:160ms] mx-auto mt-5 max-w-xl text-base text-muted-foreground">
          Toda la oferta comercial de tu ciudad, centralizada. Sin grupos de WhatsApp, sin dar vueltas.
        </p>

        <div className="animate-fade-up [animation-delay:240ms] mt-10 group relative mx-auto max-w-3xl">
          <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-coral/20 via-amber/15 to-teal/20 opacity-60 blur-xl transition duration-500 group-focus-within:opacity-100" />
          <div className="relative flex items-center rounded-2xl bg-card ring-1 ring-border shadow-[0_24px_60px_-24px_oklch(0.16_0.012_60_/_0.25)]">
            <div className="pl-5 sm:pl-6 text-muted-foreground">
              <Search className="size-5" />
            </div>
            <div className="flex-1 relative">
              <input
                type="text"
                className="w-full h-16 sm:h-[72px] bg-transparent px-4 text-base sm:text-lg outline-none placeholder:text-transparent"
                placeholder="."
                aria-label="Buscar producto"
              />
              <div className="pointer-events-none absolute inset-0 flex items-center px-4 text-base sm:text-lg text-muted-foreground/70">
                <span className="truncate">
                  ¿Qué producto estás buscando? Ej.{" "}
                  <span key={idx} className="animate-fade-up font-medium text-foreground inline-block">
                    {rotating[idx]}
                  </span>
                </span>
              </div>
            </div>
            <button className="mr-2 sm:mr-3 my-2 inline-flex items-center gap-2 rounded-xl bg-foreground text-background px-4 sm:px-6 py-3 text-sm font-semibold hover:bg-coral transition-colors">
              <Search className="size-4" />
              <span className="hidden sm:inline">Buscar</span>
            </button>
          </div>
          <div className="mt-2 hidden sm:flex justify-end pr-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/70">
            Pulsa <kbd className="mx-1 rounded border border-border px-1 py-0.5">Enter</kbd> para buscar
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:320ms] mt-8 flex flex-wrap justify-center gap-2 px-2">
          {chips.map((c) => (
            <button
              key={c.label}
              className={[
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                c.active
                  ? "bg-foreground text-background shadow-sm"
                  : "bg-card text-muted-foreground ring-1 ring-border hover:ring-foreground/30 hover:text-foreground",
              ].join(" ")}
            >
              <span>{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}