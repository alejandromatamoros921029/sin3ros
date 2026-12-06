import { useSyncExternalStore } from "react";
import type { Mode, Zone } from "./data";
import type { ListItem } from "./optimizer";

export type Channel = "directo" | "whatsapp";
export type ReqStatus = "enviada" | "contacto" | "confirmado" | "vendido";
export type DemoRequest = {
  folio: string;
  channel: Channel;
  branchId: string;
  items: Array<{ slug: string; pres: string; qty: number; price: number }>;
  total: number;
  status: ReqStatus;
  createdAt: number;
};
export type DemoState = {
  zone: Zone;
  mode: Mode;
  list: ListItem[];
  requests: DemoRequest[];
  viewed: string[]; // vistas deduplicadas por producto en esta sesión
  unmet: string[]; // búsquedas sin resultados
  next: number;
};

export const sampleList: ListItem[] = [
  { slug: "aceite-girasol-1l", pres: "c12", ideal: 3, target: 50, cap: 56 },
  { slug: "arroz-grano-largo-25kg", pres: "u", ideal: 4, min: 2, target: 17, cap: 19.5 },
  { slug: "pollo-entero-kg", pres: "u", ideal: 20, target: 3 },
];

const initial: DemoState = { zone: "Plaza", mode: "recogida", list: [], requests: [], viewed: [], unmet: [], next: 1001 };
const KEY = "sin3ros-demo-v1";
let state: DemoState = initial;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...initial, ...(JSON.parse(raw) as Partial<DemoState>) };
  } catch {
    /* estado demo corrupto: se reinicia */
  }
}
function set(fn: (s: DemoState) => DemoState) {
  load();
  state = fn(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* sin almacenamiento */
  }
  subs.forEach((f) => f());
}

export function useDemo(): DemoState {
  return useSyncExternalStore(
    (f) => { subs.add(f); return () => subs.delete(f); },
    () => { load(); return state; },
    () => initial,
  );
}

const sameItem = (a: { slug: string; pres: string }, b: { slug: string; pres: string }) => a.slug === b.slug && a.pres === b.pres;

export const demo = {
  setZone: (zone: Zone) => set((s) => ({ ...s, zone })),
  setMode: (mode: Mode) => set((s) => ({ ...s, mode })),
  addItem: (item: ListItem) => set((s) => (s.list.some((x) => x.slug === item.slug) ? s : { ...s, list: [...s.list, item] })),
  removeItem: (slug: string) => set((s) => ({ ...s, list: s.list.filter((x) => x.slug !== slug) })),
  updateItem: (slug: string, patch: Partial<ListItem>) =>
    set((s) => ({
      ...s,
      list: s.list.map((x) => {
        if (x.slug !== slug) return x;
        const merged: ListItem = { ...x, ...patch };
        // Campos opcionales vacíos se eliminan.
        (["min", "target", "cap"] as const).forEach((k) => { if (merged[k] === undefined || Number.isNaN(merged[k])) delete merged[k]; });
        return merged;
      }),
    })),
  loadSample: () => set((s) => ({ ...s, list: sampleList.map((x) => ({ ...x })) })),
  clearList: () => set((s) => ({ ...s, list: [] })),
  recordView: (slug: string) => set((s) => (s.viewed.includes(slug) ? s : { ...s, viewed: [...s.viewed, slug] })),
  recordUnmet: (q: string) => set((s) => (s.unmet.includes(q) ? s : { ...s, unmet: [...s.unmet, q].slice(-10) })),
  createRequest: (r: Omit<DemoRequest, "folio" | "status" | "createdAt">): string => {
    let folio = "";
    set((s) => {
      folio = `S3-${s.next}`;
      const req: DemoRequest = { ...r, folio, status: r.channel === "whatsapp" ? "contacto" : "enviada", createdAt: Date.now() };
      return { ...s, next: s.next + 1, requests: [req, ...s.requests] };
    });
    return folio;
  },
  /** Solo el comercio confirma: contacto/enviada → confirmado. Repetir no cambia nada. */
  confirm: (folio: string) => set((s) => ({ ...s, requests: s.requests.map((r) => (r.folio === folio && (r.status === "enviada" || r.status === "contacto") ? { ...r, status: "confirmado" } : r)) })),
  /** Venta solo sobre un pedido confirmado; idempotente. */
  registerSale: (folio: string) => set((s) => ({ ...s, requests: s.requests.map((r) => (r.folio === folio && r.status === "confirmado" ? { ...r, status: "vendido" } : r)) })),
  reset: () => set(() => initial),
};

export { sameItem };
export const statusLabel: Record<ReqStatus, string> = {
  enviada: "Solicitud enviada · esperando al comercio",
  contacto: "Contacto WhatsApp · aún no es pedido",
  confirmado: "Pedido confirmado por el comercio",
  vendido: "Venta registrada",
};
