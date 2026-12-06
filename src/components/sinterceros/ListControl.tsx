import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, Plus, Trash2 } from "lucide-react";
import { findBranch, offersFor, presentationsFor } from "@/lib/demo/data";
import { demo, useDemo } from "@/lib/demo/store";

export function ListControl({ slug, qty }: { slug: string; qty: number }) {
  const { list } = useDemo();
  const pres = presentationsFor(slug);
  const [presId, setPresId] = useState(pres[0]?.id ?? "u");
  const inList = list.find((x) => x.slug === slug);
  const offers = offersFor(slug).filter((x) => x.pres === presId).sort((a, b) => a.price - b.price);

  useEffect(() => { demo.recordView(slug); }, [slug]);

  return (
    <div className="mt-5">
      <label className="block text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
        Presentación
        <select value={presId} onChange={(e) => setPresId(e.target.value)} className="mt-1 block w-full rounded-lg bg-background ring-1 ring-border px-3 py-2 text-sm font-sans normal-case tracking-normal text-foreground">
          {pres.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </label>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {inList ? (
          <>
            <Link to="/mi-lista" className="rounded-xl bg-foreground text-background py-3 text-sm font-bold text-center inline-flex items-center justify-center gap-1.5">
              <Check className="size-4" /> En Mi lista
            </Link>
            <button onClick={() => demo.removeItem(slug)} className="rounded-xl bg-card ring-1 ring-border py-3 text-sm font-bold inline-flex items-center justify-center gap-1.5">
              <Trash2 className="size-4" /> Quitar de Mi lista
            </button>
          </>
        ) : (
          <button onClick={() => demo.addItem({ slug, pres: presId, ideal: qty })} className="col-span-2 rounded-xl bg-foreground text-background py-3 text-sm font-bold hover:bg-coral transition inline-flex items-center justify-center gap-1.5">
            <Plus className="size-4" /> Agregar a Mi lista
          </button>
        )}
      </div>
      <div className="mt-4">
        <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">Ofertas vigentes (demo)</p>
        {offers.length === 0 ? (
          <p className="mt-1 text-sm text-muted-foreground">Ninguna sucursal demo tiene esta presentación ahora.</p>
        ) : (
          <ul className="mt-1 divide-y divide-border text-sm">
            {offers.map((x) => (
              <li key={x.branchId} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 py-1.5">
                <span className="min-w-0 truncate">{findBranch(x.branchId)?.name}</span>
                <span className="font-semibold">${x.price.toFixed(2)} · {x.stock} disp.</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
