import { createFileRoute, Link } from "@tanstack/react-router";
import { StickyHeader } from "@/components/sinterceros/StickyHeader";
import { findProduct } from "@/lib/sinterceros-data";
import { findBranch } from "@/lib/demo/data";
import { statusLabel, useDemo } from "@/lib/demo/store";

export const Route = createFileRoute("/solicitudes")({
  component: Solicitudes,
  head: () => ({
    meta: [
      { title: "Mis solicitudes · Sin3ros demo" },
      { name: "description", content: "Estado de tus solicitudes y contactos simulados." },
      { property: "og:title", content: "Mis solicitudes · Sin3ros" },
      { property: "og:description", content: "Estado de tus solicitudes (demo)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function Solicitudes() {
  const { requests } = useDemo();
  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />
      <main className="mx-auto max-w-3xl px-3 sm:px-6 py-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Mis solicitudes</h1>
        <p className="text-sm text-muted-foreground">Simuladas: no se envía ningún mensaje real.</p>
        {requests.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-card ring-1 ring-border p-8 text-center text-sm text-muted-foreground">
            Aún no has enviado solicitudes. <Link to="/mi-lista" className="font-semibold text-coral">Ir a Mi lista</Link>
          </div>
        ) : (
          <ul className="mt-4 space-y-3">
            {requests.map((r) => (
              <li key={r.folio} className="rounded-2xl bg-card ring-1 ring-border p-4" data-testid="request">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-bold">{r.folio}</p>
                    <p className="truncate text-sm">{findBranch(r.branchId)?.name}</p>
                  </div>
                  <span className="rounded-md bg-muted px-2 py-1 text-[11px] font-semibold h-fit">{r.channel === "whatsapp" ? "WhatsApp (simulado)" : "Directo"}</span>
                </div>
                <p className="mt-2 text-sm font-semibold">{statusLabel[r.status]}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {r.items.map((i) => `${i.qty} × ${findProduct(i.slug)?.name ?? i.slug}`).join(" · ")} · ${r.total.toFixed(2)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
