import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-8 w-auto" />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            El Google de los productos locales. Centralizando la oferta del ecosistema Tecopos en una sola experiencia.
          </p>
          <div className="mt-5 flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
            <span className="size-1.5 rounded-full bg-success animate-pulse" />
            Plataforma operativa
          </div>
        </div>
        <FooterCol title="Comprar" links={["Tendencias", "Ofertas del día", "Mayoristas", "Categorías", "Cerca de mí"]} />
        <FooterCol title="Vender" links={["Crear negocio", "Publicar productos", "Ser verificado", "Planes Premium", "API Tecopos"]} />
        <FooterCol title="Soporte" links={["Centro de ayuda", "Sistema de confianza", "Términos", "Privacidad", "Contacto"]} />
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
          <span>© 2026 Sinterceros · Ecosistema Tecopos</span>
          <span>Hecho con obsesión por el detalle.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-foreground">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="hover:text-foreground transition-colors">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}