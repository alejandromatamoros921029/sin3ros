import { createFileRoute, Link } from "@tanstack/react-router";
import { FlaskConical, Search } from "lucide-react";
import { StickyHeader } from "@/components/sinterceros/StickyHeader";
import { findProduct } from "@/lib/sinterceros-data";
import { branches, demoMetrics, offers, zoneSignals, type Metrics } from "@/lib/demo/data";
import { demo, statusLabel, useDemo, type DemoRequest } from "@/lib/demo/store";

export const Route = createFileRoute("/panel")({
  validateSearch: (search: Record<string, unknown>): { sucursal?: string } =>
    typeof search["sucursal"] === "string" ? { sucursal: search["sucursal"] } : {},
  component: Panel,
  head: () => ({
    meta: [
      { title: "Panel del comercio · Sin3ros demo" },
      { name: "description", content: "Vista de demostración del comercio por sucursal." },
      { property: "og:title", content: "Panel del comercio · Sin3ros" },
      { property: "og:description", content: "Métricas por sucursal (demo)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const empty: Metrics = { views: 0, whatsapp: 0, direct: 0, confDirect: 0, confWhatsapp: 0, sales: 0, newBuyers: 0 };
const add = (a: Metrics, b: Metrics): Metrics => ({
  views: a.views + b.views, whatsapp: a.whatsapp + b.whatsapp, direct: a.direct + b.direct,
  confDirect: a.confDirect + b.confDirect, confWhatsapp: a.confWhatsapp + b.confWhatsapp, sales: a.sales + b.sales, newBuyers: a.newBuyers + b.newBuyers,
});
const confirmed = (r: DemoRequest) => r.status === "confirmado" || r.status === "vendido";

function Panel() {
  const { sucursal } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { requests, viewed, unmet, zone } = useDemo();
  const ids = sucursal && branches.some((b) => b.id === sucursal) ? [sucursal] : branches.map((b) => b.id);
  const own = requests.filter((r) => ids.includes(r.branchId));
  const ownSlugs = new Set(offers.filter((o) => ids.includes(o.branchId)).map((o) => o.slug));

  const sample = ids.reduce((acc, id) => add(acc, demoMetrics[id] ?? empty), empty);
  const session: Metrics = {
    views: viewed.filter((s) => ownSlugs.has(s)).length,
    whatsapp: own.filter((r) => r.channel === "whatsapp").length,
    direct: own.filter((r) => r.channel === "directo").length,
    confDirect: own.filter((r) => r.channel === "directo" && confirmed(r)).length,
    confWhatsapp: own.filter((r) => r.channel === "whatsapp" && confirmed(r)).length,
    sales: own.filter((r) => r.status === "vendido").length,
    newBuyers: own.some((r) => r.status === "vendido") ? 1 : 0,
  };
  const rows: Array<[string, keyof Metrics]> = [
    ["Visitas de producto", "views"], ["Contactos WhatsApp", "whatsapp"], ["Solicitudes directas", "direct"],
    ["Pedidos confirmados · directo", "confDirect"], ["Pedidos confirmados · WhatsApp", "confWhatsapp"], ["Ventas registradas", "sales"], ["Compradores nuevos", "newBuyers"],
  ];
  const trends = Object.entries(zoneSignals[zone]).filter(([s]) => ownSlugs.has(s)).sort((a, b) => b[1] - a[1]);

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />
      <main className="mx-auto max-w-6xl px-3 sm:px-6 py-6">
        <div className="flex items-start gap-2 rounded-xl bg-amber/10 ring-1 ring-amber/30 px-3 py-2 text-xs">
          <FlaskConical className="size-4 shrink-0 text-amber" />
          <p className="min-w-0"><strong>Vista de demostración del comercio.</strong> "Ejemplo" son cifras ficticias; "Esta sesión" es tu actividad en este navegador.</p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Panel del comercio</h1>
          <label className="text-xs font-semibold">Sucursal
            <select aria-label="Sucursal" value={sucursal ?? ""} onChange={(e) => navigate({ search: e.target.value ? { sucursal: e.target.value } : {} })}
              className="mt-1 block w-full sm:w-72 rounded-lg bg-card ring-1 ring-border px-3 py-2 text-sm">
              <option value="">Todas las sucursales</option>
              {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </label>
        </div>

        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-2">
          {rows.map(([label, k]) => (
            <div key={k} className="rounded-2xl bg-card ring-1 ring-border p-3" data-testid={`metric-${k}`}>
              <p className="text-[11px] font-semibold text-muted-foreground">{label}</p>
              <p className="mt-1 font-display text-2xl font-bold" data-testid={`session-${k}`}>+{session[k]}</p>
              <p className="text-[11px] text-muted-foreground">Esta sesión · Ejemplo: {sample[k].toLocaleString("es")}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">Abrir WhatsApp cuenta como contacto, no como pedido. Un pedido existe cuando el comercio confirma el folio; la venta, cuando se registra sobre ese folio. Comprador nuevo: solo con identidad vinculada (aquí, el comprador demo).</p>

        <h2 className="mt-6 font-display text-xl font-bold">Solicitudes y contactos</h2>
        {own.length === 0 ? (
          <p className="mt-2 rounded-xl bg-card ring-1 ring-border p-4 text-sm text-muted-foreground">Sin actividad de la sesión para esta selección. Crea una solicitud desde <Link to="/opciones" className="font-semibold text-coral">Opciones de compra</Link>.</p>
        ) : (
          <ul className="mt-2 space-y-2">
            {own.map((r) => (
              <li key={r.folio} className="rounded-2xl bg-card ring-1 ring-border p-3" data-testid={`panel-${r.folio}`}>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <div className="min-w-0">
                    <p className="font-mono font-bold">{r.folio} <span className="font-sans text-xs font-medium text-muted-foreground">· {r.channel === "whatsapp" ? "WhatsApp" : "Directo"} · {branches.find((b) => b.id === r.branchId)?.name}</span></p>
                    <p className="text-sm">{statusLabel[r.status]}</p>
                    <p className="text-xs text-muted-foreground truncate">{r.items.map((i) => `${i.qty} × ${findProduct(i.slug)?.name ?? i.slug}`).join(" · ")} · ${r.total.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <button disabled={confirmed(r)} onClick={() => demo.confirm(r.folio)} className="rounded-lg bg-foreground text-background px-3 py-1.5 text-xs font-bold disabled:opacity-40">Confirmar pedido</button>
                    <button disabled={r.status !== "confirmado"} onClick={() => demo.registerSale(r.folio)} className="rounded-lg ring-1 ring-border px-3 py-1.5 text-xs font-bold disabled:opacity-40">{r.status === "vendido" ? "Venta registrada" : "Registrar venta"}</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <section className="rounded-2xl bg-card ring-1 ring-border p-4">
            <h2 className="font-display text-lg font-bold">Tendencia de tus productos en {zone}</h2>
            {trends.length === 0 ? <p className="mt-1 text-sm text-muted-foreground">Sin señal en esta zona.</p> : (
              <ul className="mt-2 space-y-1 text-sm">
                {trends.map(([s, n]) => <li key={s} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2"><span className="min-w-0 truncate">{findProduct(s)?.name ?? s}</span><span className="font-mono">{n}</span></li>)}
              </ul>
            )}
          </section>
          <section className="rounded-2xl bg-card ring-1 ring-border p-4">
            <h2 className="flex items-center gap-1.5 font-display text-lg font-bold"><Search className="size-4" /> Se busca sin disponibilidad</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {["leche en polvo (ejemplo)", "detergente 5 kg (ejemplo)", ...unmet.map((q) => `${q} (esta sesión)`)].map((q) => <li key={q}>{q}</li>)}
            </ul>
          </section>
        </div>
      </main>
    </div>
  );
}
