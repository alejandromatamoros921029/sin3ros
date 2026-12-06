import { ShieldCheck, BadgeCheck, Award, Star, Zap } from "lucide-react";

const levels = [
  { label: "Verificado", dot: "bg-success" },
  { label: "Verificado Plus", dot: "bg-teal" },
  { label: "Partner Tecopos", dot: "bg-blue-brand" },
  { label: "Premium", dot: "bg-amber" },
  { label: "Elite Vendor", dot: "bg-coral" },
];

const checks = [
  { icon: BadgeCheck, text: "Dirección validada" },
  { icon: ShieldCheck, text: "Identidad y teléfono" },
  { icon: Zap, text: "Negocio activo en Tecopos" },
  { icon: Star, text: "Historial positivo" },
  { icon: Award, text: "Verificación Tecopos" },
];

export function TrustBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-foreground text-background p-8 sm:p-12">
        <div className="absolute -top-20 -right-20 size-80 rounded-full bg-coral/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 size-72 rounded-full bg-teal/20 blur-3xl" />
        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-background/80">
              <ShieldCheck className="size-3 text-teal" /> Sistema de confianza
            </span>
            <h2 className="mt-5 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.05]">
              Comprar nunca fue tan{" "}
              <span className="italic font-serif font-medium text-amber">seguro</span>.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-background/70 max-w-md">
              Cada negocio en Sinterceros pasa por un riguroso proceso de validación del equipo Tecopos. Cinco niveles de verificación visibles a primera vista.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {levels.map((l) => (
                <span
                  key={l.label}
                  className="inline-flex items-center gap-2 rounded-full bg-background/10 ring-1 ring-background/15 px-3 py-1.5 text-xs font-semibold"
                >
                  <span className={`size-1.5 rounded-full ${l.dot}`} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {checks.map(({ icon: Icon, text }) => (
              <div key={text} className="rounded-2xl bg-background/5 ring-1 ring-background/10 p-4 flex items-center gap-3">
                <span className="size-9 grid place-items-center rounded-xl bg-teal/15 text-teal">
                  <Icon className="size-4" />
                </span>
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
            <div className="rounded-2xl bg-amber text-foreground p-4 flex items-center gap-3 sm:col-span-2">
              <span className="size-9 grid place-items-center rounded-xl bg-foreground/10 text-foreground">
                <Award className="size-4" />
              </span>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-60">Garantía Tecopos</div>
                <div className="text-sm font-bold">Cada compra está respaldada por el ecosistema Tecopos.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}