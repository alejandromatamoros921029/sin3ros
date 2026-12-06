import { createFileRoute, Link } from "@tanstack/react-router";
import { ListChecks, Trash2 } from "lucide-react";
import { StickyHeader } from "@/components/sinterceros/StickyHeader";
import { findProduct } from "@/lib/sinterceros-data";
import { presentationsFor, zones, type Mode, type Zone } from "@/lib/demo/data";
import { demo, useDemo } from "@/lib/demo/store";

export const Route = createFileRoute("/mi-lista")({
  component: MiLista,
  head: () => ({
    meta: [
      { title: "Mi lista · Sin3ros demo" },
      { name: "description", content: "Arma tu lista con presentación, cantidades, precio objetivo y tope." },
      { property: "og:title", content: "Mi lista · Sin3ros" },
      { property: "og:description", content: "Arma tu lista y compara sucursales (demo)." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const num = (v: string) => (v === "" ? undefined : Number(v));
const field = "mt-1 w-full rounded-lg bg-background ring-1 ring-border px-2 py-1.5 text-sm";

function MiLista() {
  const { list, zone, mode } = useDemo();
  return (
    <div className="min-h-screen bg-background">
      <StickyHeader />
      <main className="mx-auto max-w-3xl px-3 sm:px-6 py-6">
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">Mi lista</h1>
        <p className="text-sm text-muted-foreground">Datos de demostración. Se guarda en este navegador.</p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 rounded-2xl bg-card ring-1 ring-border p-4">
          <label className="text-xs font-semibold">Zona
            <select aria-label="Zona de entrega" value={zone} onChange={(e) => demo.setZone(e.target.value as Zone)} className={field}>
              {zones.map((z) => <option key={z}>{z}</option>)}
            </select>
          </label>
          <fieldset className="text-xs font-semibold">
            <legend>Modo</legend>
            <div className="mt-1 grid grid-cols-2 gap-1 rounded-lg ring-1 ring-border p-1">
              {(["recogida", "domicilio"] as Mode[]).map((m) => (
                <button key={m} type="button" aria-pressed={mode === m} onClick={() => demo.setMode(m)}
                  className={`rounded-md py-1.5 text-sm capitalize ${mode === m ? "bg-foreground text-background" : "text-muted-foreground"}`}>
                  {m}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        {list.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-card ring-1 ring-border p-8 text-center">
            <ListChecks className="mx-auto size-8 text-muted-foreground" />
            <p className="mt-2 font-semibold">Tu lista está vacía</p>
            <p className="text-sm text-muted-foreground">Agrega productos desde su ficha o carga el ejemplo.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button onClick={() => demo.loadSample()} className="rounded-xl bg-foreground text-background px-4 py-2 text-sm font-bold">Cargar lista de ejemplo (3 productos)</button>
              <Link to="/" className="rounded-xl ring-1 ring-border px-4 py-2 text-sm font-bold">Ir a la portada</Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="mt-4 space-y-3">
              {list.map((it) => {
                const p = findProduct(it.slug);
                return (
                  <li key={it.slug} className="rounded-2xl bg-card ring-1 ring-border p-3" data-testid="list-item">
                    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                      {p && <img src={p.image} alt="" className="size-12 rounded-lg object-cover" />}
                      <Link to="/producto/$slug" params={{ slug: it.slug }} className="min-w-0 truncate font-semibold">{p?.name ?? it.slug}</Link>
                      <button aria-label={`Quitar ${p?.name ?? it.slug}`} onClick={() => demo.removeItem(it.slug)} className="size-8 grid place-items-center rounded-lg ring-1 ring-border"><Trash2 className="size-4" /></button>
                    </div>
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] font-semibold text-muted-foreground">
                      <label className="col-span-2 sm:col-span-1">Presentación
                        <select value={it.pres} onChange={(e) => demo.updateItem(it.slug, { pres: e.target.value })} className={field}>
                          {presentationsFor(it.slug).map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
                        </select>
                      </label>
                      <label>Cantidad ideal
                        <input type="number" min={1} value={it.ideal} onChange={(e) => demo.updateItem(it.slug, { ideal: Math.max(1, Number(e.target.value) || 1) })} className={field} />
                      </label>
                      <label>Mínima (opc.)
                        <input type="number" min={0} value={it.min ?? ""} onChange={(e) => { const v = num(e.target.value); demo.updateItem(it.slug, v === undefined ? { min: NaN } : { min: v }); }} className={field} />
                      </label>
                      <label>Precio objetivo
                        <input type="number" min={0} step="0.01" value={it.target ?? ""} onChange={(e) => { const v = num(e.target.value); demo.updateItem(it.slug, v === undefined ? { target: NaN } : { target: v }); }} className={field} />
                      </label>
                      <label>Tope (opc.)
                        <input type="number" min={0} step="0.01" value={it.cap ?? ""} onChange={(e) => { const v = num(e.target.value); demo.updateItem(it.slug, v === undefined ? { cap: NaN } : { cap: v }); }} className={field} />
                      </label>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/opciones" className="flex-1 rounded-xl bg-foreground text-background py-3 text-center text-sm font-bold hover:bg-coral transition">Ver opciones de compra</Link>
              <button onClick={() => demo.clearList()} className="rounded-xl ring-1 ring-border px-4 py-3 text-sm font-bold">Vaciar</button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
