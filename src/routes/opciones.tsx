import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, MessageCircle, Route as RouteIcon, Send, X } from "lucide-react";
import { StickyHeader } from "@/components/sinterceros/StickyHeader";
import { findProduct } from "@/lib/sinterceros-data";
import { presentationsFor, type Branch } from "@/lib/demo/data";
import { computeOptions, fmtTime, simulateRoute, type BranchPart, type Option } from "@/lib/demo/optimizer";
import { demo, useDemo, type Channel } from "@/lib/demo/store";

export const Route = createFileRoute("/opciones")({
  component: Opciones,
  head: () => ({
    meta: [
      { title: "Opciones de compra · Sin3ros demo" },
      { name: "description", content: "Compara Menos paradas y Menor costo con cobertura y faltantes." },
      { property: "og:title", content: "Opciones de compra · Sin3ros" },
      { property: "og:description", content: "Menos paradas vs. menor costo (demo)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const pname = (slug: string) => findProduct(slug)?.name ?? slug;
const plabel = (slug: string, pres: string) => presentationsFor(slug).find((p) => p.id === pres)?.label ?? pres;
const money = (n: number) => `$${n.toFixed(2)}`;

type Sent = { folio: string; channel: Channel; branch: Branch; message: string };

function Opciones() {
  const { list, zone, mode } = useDemo();
  const [sent, setSent] = useState<Sent | null>(null);
  const { fewestStops, lowestCost } = computeOptions(list, zone, mode);

  const send = (part: BranchPart, channel: Channel) => {
    const items = part.lines.map((l) => ({ slug: l.slug, pres: l.pres, qty: l.qty, price: l.price }));
    const folio = demo.createRequest({ channel, branchId: part.branch.id, items, total: part.total });
    const message = [
      `Hola ${part.branch.business}, solicitud ${folio} desde Sin3ros:`,
      ...part.lines.map((l) => `• ${l.qty} × ${pname(l.slug)} (${plabel(l.slug, l.pres)}) a ${money(l.price)}`),
      `Modo: ${mode}${mode === "domicilio" ? ` en ${zone} (entrega ${money(part.delivery)})` : ""}. Total: ${money(part.total)}.`,
    ].join("\n");
    setSent({ folio, channel, branch: part.branch, message });
  };

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />
      <main className="mx-auto max-w-6xl px-3 sm:px-6 py-6">
        <Link to="/mi-lista" className="text-sm font-medium text-muted-foreground">← Mi lista</Link>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight">Opciones de compra</h1>
        <p className="text-sm text-muted-foreground">{list.length} productos · {zone} · {mode} · datos de demostración</p>

        {list.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-card ring-1 ring-border p-8 text-center text-sm">
            Tu lista está vacía. <Link to="/mi-lista" className="font-semibold text-coral">Agrega productos</Link>
          </div>
        ) : !fewestStops || !lowestCost ? (
          <div className="mt-6 rounded-2xl bg-card ring-1 ring-border p-8 text-center text-sm">
            Ninguna sucursal demo {mode === "domicilio" ? `entrega en ${zone}` : "tiene estos productos"}. Cambia la zona o elige recogida.
          </div>
        ) : (
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <OptionCard title="Menos paradas" option={fewestStops} mode={mode} zone={zone} onSend={send} />
            <OptionCard title="Menor costo" option={lowestCost} mode={mode} zone={zone} onSend={send} />
          </div>
        )}
      </main>

      {sent && (
        <div role="dialog" aria-label="Solicitud creada" className="fixed inset-0 z-[60] grid place-items-end sm:place-items-center bg-foreground/40 p-3">
          <div className="w-full max-w-md rounded-2xl bg-card p-5 shadow-xl">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-muted-foreground">{sent.channel === "whatsapp" ? "WhatsApp simulado · no se abrió ningún número" : "Solicitud directa simulada"}</p>
                <p className="font-display text-2xl font-bold">Folio {sent.folio}</p>
              </div>
              <button aria-label="Cerrar" onClick={() => setSent(null)} className="size-8 grid place-items-center rounded-lg ring-1 ring-border"><X className="size-4" /></button>
            </div>
            <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-muted p-3 text-xs font-sans">{sent.message}</pre>
            <p className="mt-3 text-sm">
              Estado: <strong>{sent.channel === "whatsapp" ? "Contacto (aún no es pedido)" : "Enviada al comercio"}</strong>
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link to="/solicitudes" className="rounded-xl ring-1 ring-border py-2.5 text-center text-sm font-bold">Mis solicitudes</Link>
              <Link to="/panel" search={{ sucursal: sent.branch.id }} className="rounded-xl bg-foreground text-background py-2.5 text-center text-sm font-bold">Ver en el panel</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OptionCard({ title, option, mode, zone, onSend }: { title: string; option: Option; mode: string; zone: Parameters<typeof simulateRoute>[1]; onSend: (p: BranchPart, c: Channel) => void }) {
  const issues = option.items.filter((i) => i.missing > 0 || i.belowMin);
  const route = mode === "recogida" && option.branches.length > 1 ? simulateRoute(option.branches, zone) : [];
  return (
    <section aria-label={title} className="rounded-2xl bg-card ring-1 ring-border p-4 sm:p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
        <div className="min-w-0">
          <h2 className="font-display text-xl font-bold">{title}</h2>
          <p className="text-sm text-muted-foreground">{option.branches.length} {option.branches.length === 1 ? "sucursal" : "sucursales"} · cobertura {Math.round(option.coverage * 100)}%</p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl font-bold" data-testid="option-total">{money(option.total)}</p>
          {option.partial && <p className="text-[11px] font-bold text-coral">Total parcial</p>}
        </div>
      </div>

      <div className="mt-3 h-2 rounded-full bg-muted overflow-hidden">
        <div className="h-full bg-teal" style={{ width: `${option.coverage * 100}%` }} />
      </div>

      {issues.length > 0 ? (
        <div className="mt-3 rounded-xl bg-coral/10 ring-1 ring-coral/30 p-3 text-sm">
          <p className="flex items-center gap-1.5 font-semibold"><AlertTriangle className="size-4 text-coral" /> Faltantes</p>
          <ul className="mt-1 space-y-0.5 text-xs">
            {issues.map((i) => (
              <li key={i.slug}>
                {pname(i.slug)}: faltan {i.missing} de {i.ideal}
                {i.overCap && " · hay oferta pero supera tu tope"}
                {i.belowMin && " · no alcanza la cantidad mínima"}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-3 text-sm font-semibold text-teal">Sin faltantes: se surte toda la lista.</p>
      )}

      <div className="mt-4 space-y-3">
        {option.branches.map((p) => (
          <div key={p.branch.id} className="rounded-xl ring-1 ring-border p-3">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <p className="min-w-0 truncate font-semibold">{p.branch.name}</p>
              <p className="font-bold">{money(p.total)}</p>
            </div>
            <ul className="mt-1 text-xs text-muted-foreground space-y-0.5">
              {p.lines.map((l) => (
                <li key={l.slug} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                  <span className="min-w-0 truncate">{l.qty} × {pname(l.slug)} · {plabel(l.slug, l.pres)}{l.overTarget ? " · sobre objetivo" : ""}</span>
                  <span>{money(l.subtotal)}</span>
                </li>
              ))}
              {mode === "domicilio" && (
                <li className="grid grid-cols-[minmax(0,1fr)_auto] gap-2"><span>Entrega a {zone}</span><span>{money(p.delivery)}</span></li>
              )}
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button onClick={() => onSend(p, "directo")} className="rounded-lg bg-foreground text-background py-2 text-xs font-bold inline-flex items-center justify-center gap-1"><Send className="size-3.5" /> Solicitar directo</button>
              <button onClick={() => onSend(p, "whatsapp")} className="rounded-lg ring-1 ring-border py-2 text-xs font-bold inline-flex items-center justify-center gap-1"><MessageCircle className="size-3.5" /> Contactar por WhatsApp</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-xs text-muted-foreground">
        Productos {money(option.goods)}{mode === "domicilio" ? ` + entrega ${money(option.delivery)} (una vez por sucursal)` : ""} = <strong className="text-foreground">{money(option.total)}</strong>
      </div>

      {route.length > 0 && (
        <div className="mt-4 rounded-xl bg-muted p-3">
          <p className="flex items-center gap-1.5 text-sm font-semibold"><RouteIcon className="size-4" /> Recorrido sugerido · simulado</p>
          <ol className="mt-1 space-y-1 text-xs">
            {route.map((s, i) => (
              <li key={s.branch.id}>
                {i + 1}. {s.branch.name} · llegada {fmtTime(s.arrive)} (+{s.travel} min) · abre {s.branch.hours}{s.openOk ? "" : " · cerrado a esa hora"}
              </li>
            ))}
          </ol>
          <p className="mt-1 text-[11px] text-muted-foreground">Salida 9:00 desde {zone}. Tiempos ficticios, sin mapas ni GPS.</p>
        </div>
      )}
    </section>
  );
}
