import { branches, offers as allOffers, travelMinutes, type Branch, type Mode, type Offer, type Zone } from "./data";

export type ListItem = {
  slug: string;
  pres: string;
  ideal: number;
  min?: number;
  target?: number;
  cap?: number;
};

export type Line = {
  slug: string;
  pres: string;
  branchId: string;
  qty: number;
  price: number;
  subtotal: number;
  overTarget: boolean;
};
export type ItemResult = {
  slug: string;
  pres: string;
  ideal: number;
  covered: number;
  missing: number;
  belowMin: boolean;
  overCap: boolean; // hay oferta pero supera el tope
};
export type BranchPart = { branch: Branch; lines: Line[]; goods: number; delivery: number; total: number };
export type Option = {
  branches: BranchPart[];
  items: ItemResult[];
  coverage: number; // 0..1 por unidades
  goods: number;
  delivery: number;
  total: number;
  partial: boolean;
};

function eligible(mode: Mode, zone: Zone): Branch[] {
  return mode === "domicilio" ? branches.filter((b) => b.deliveryZones.includes(zone)) : branches;
}

function allocate(set: Branch[], list: ListItem[], offers: Offer[], pool: Branch[]): Option {
  const lines: Line[] = [];
  const items: ItemResult[] = list.map((it) => {
    const all = offers.filter((x) => x.slug === it.slug && x.pres === it.pres && x.stock > 0 && set.some((b) => b.id === x.branchId));
    const ok = all.filter((x) => it.cap === undefined || x.price <= it.cap).sort((a, b) => a.price - b.price);
    let remaining = it.ideal;
    for (const x of ok) {
      if (remaining <= 0) break;
      const qty = Math.min(remaining, x.stock);
      remaining -= qty;
      lines.push({ slug: it.slug, pres: it.pres, branchId: x.branchId, qty, price: x.price, subtotal: round(qty * x.price), overTarget: it.target !== undefined && x.price > it.target });
    }
    const covered = it.ideal - remaining;
    return {
      slug: it.slug, pres: it.pres, ideal: it.ideal, covered, missing: remaining,
      belowMin: covered < (it.min ?? it.ideal),
      // Hay existencia en la zona pero a un precio por encima del tope.
      overCap: remaining > 0 && offers.some((x) => x.slug === it.slug && x.pres === it.pres && x.stock > 0 && it.cap !== undefined && x.price > it.cap && pool.some((b) => b.id === x.branchId)),
    };
  });
  return build(set, lines, items, list);
}

function build(set: Branch[], lines: Line[], items: ItemResult[], list: ListItem[]): Option {
  const parts: BranchPart[] = set
    .map((branch) => {
      const ls = lines.filter((l) => l.branchId === branch.id);
      const goods = round(ls.reduce((s, l) => s + l.subtotal, 0));
      return { branch, lines: ls, goods, delivery: 0, total: goods };
    })
    .filter((p) => p.lines.length > 0);
  const ideal = list.reduce((s, i) => s + i.ideal, 0);
  const covered = items.reduce((s, i) => s + i.covered, 0);
  const goods = round(parts.reduce((s, p) => s + p.goods, 0));
  return { branches: parts, items, coverage: ideal ? covered / ideal : 0, goods, delivery: 0, total: goods, partial: covered < ideal };
}

function withDelivery(opt: Option, mode: Mode): Option {
  if (mode !== "domicilio") return opt;
  // El costo de entrega se cuenta una sola vez por sucursal usada.
  const parts = opt.branches.map((p) => ({ ...p, delivery: p.branch.deliveryFee, total: round(p.goods + p.branch.deliveryFee) }));
  const delivery = round(parts.reduce((s, p) => s + p.delivery, 0));
  return { ...opt, branches: parts, delivery, total: round(opt.goods + delivery) };
}

function subsets<T>(arr: T[], max: number): T[][] {
  const out: T[][] = [];
  const rec = (start: number, cur: T[]) => {
    if (cur.length) out.push(cur);
    if (cur.length === max) return;
    for (let i = start; i < arr.length; i++) rec(i + 1, [...cur, arr[i] as T]);
  };
  rec(0, []);
  return out;
}

const EPS = 1e-9;

export function computeOptions(list: ListItem[], zone: Zone, mode: Mode, offers: Offer[] = allOffers) {
  const pool = eligible(mode, zone);
  if (list.length === 0 || pool.length === 0) return { fewestStops: null, lowestCost: null };
  const candidates = subsets(pool, 3).map((s) => withDelivery(allocate(s, list, offers, pool), mode)).filter((c) => c.branches.length > 0);
  if (candidates.length === 0) return { fewestStops: null, lowestCost: null };
  const best = Math.max(...candidates.map((c) => c.coverage));
  const top = candidates.filter((c) => c.coverage >= best - EPS);
  const fewestStops = [...top].sort((a, b) => a.branches.length - b.branches.length || a.total - b.total)[0] ?? null;
  const lowestCost = [...top].sort((a, b) => a.total - b.total || a.branches.length - b.branches.length)[0] ?? null;
  return { fewestStops, lowestCost };
}

export type Stop = { branch: Branch; arrive: number; travel: number; openOk: boolean };
/** Recorrido simulado: orden por horario de cierre, salida 9:00, 15 min por parada. */
export function simulateRoute(parts: BranchPart[], from: Zone, start = 540): Stop[] {
  const ordered = [...parts].map((p) => p.branch).sort((a, b) => a.closesAt - b.closesAt);
  let t = start;
  let at: Zone = from;
  return ordered.map((branch) => {
    const travel = travelMinutes[at][branch.zone];
    t += travel;
    const arrive = Math.max(t, branch.opensAt);
    t = arrive + 15;
    at = branch.zone;
    return { branch, arrive, travel, openOk: arrive < branch.closesAt };
  });
}

export const fmtTime = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
export const round = (n: number) => Math.round(n * 100) / 100;
