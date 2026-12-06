// Datos ficticios deterministas de la maqueta Sin3ros. No representan clientes reales.
export type Zone = "Plaza" | "Centro Habana" | "Playa";
export const zones: Zone[] = ["Plaza", "Centro Habana", "Playa"];
export type Mode = "recogida" | "domicilio";

export type Presentation = { id: string; label: string };
export const presentations: Record<string, Presentation[]> = {
  "aceite-girasol-1l": [{ id: "u", label: "Botella 1 L" }, { id: "c12", label: "Caja 12 botellas" }],
  "arroz-grano-largo-25kg": [{ id: "u", label: "Saco 25 kg" }],
  "pollo-entero-kg": [{ id: "u", label: "Kilogramo" }, { id: "c10", label: "Caja 10 kg" }],
  "harina-trigo-50kg": [{ id: "u", label: "Saco 50 kg" }],
  "cerveza-artesanal-pack6": [{ id: "u", label: "Pack 6" }, { id: "c4", label: "Caja 4 packs" }],
  "cafe-molido-1kg": [{ id: "u", label: "Bolsa 1 kg" }],
  "refresco-cola-24u": [{ id: "u", label: "Caja 24" }],
  "aceite-oliva-caja12": [{ id: "u", label: "Caja 12 botellas" }],
};
export function presentationsFor(slug: string): Presentation[] {
  return presentations[slug] ?? [{ id: "u", label: "Unidad" }];
}

export type Branch = {
  id: string;
  name: string;
  business: string;
  zone: Zone;
  hours: string;
  opensAt: number; // minutos desde 00:00
  closesAt: number;
  deliveryZones: Zone[];
  deliveryFee: number;
};
export const branches: Branch[] = [
  { id: "dc-vedado", name: "Distribuidora Central · Vedado", business: "Distribuidora Central", zone: "Plaza", hours: "8:00–18:00", opensAt: 480, closesAt: 1080, deliveryZones: ["Plaza", "Centro Habana"], deliveryFee: 3 },
  { id: "ab-centro", name: "Mercado Abasto · Galiano", business: "Mercado Abasto", zone: "Centro Habana", hours: "9:00–17:00", opensAt: 540, closesAt: 1020, deliveryZones: ["Centro Habana"], deliveryFee: 2 },
  { id: "gsp-plaza", name: "Granja San Pedro · Nuevo Vedado", business: "Granja San Pedro", zone: "Plaza", hours: "7:00–13:00", opensAt: 420, closesAt: 780, deliveryZones: [], deliveryFee: 0 },
  { id: "ex-playa", name: "Almacenes El Éxito · Miramar", business: "Almacenes El Éxito", zone: "Playa", hours: "8:30–19:00", opensAt: 510, closesAt: 1140, deliveryZones: ["Playa", "Plaza"], deliveryFee: 4 },
];
export function findBranch(id: string) {
  return branches.find((b) => b.id === id);
}

export type Offer = {
  branchId: string;
  slug: string;
  pres: string;
  price: number;
  stock: number;
  prevPrice?: number;
  isNew?: boolean;
  validFrom: string;
  validUntil: string;
};
// Reloj fijo de la demostración; nunca representa la disponibilidad actual.
export const DEMO_OFFER_NOW = "2026-12-06T12:00:00-05:00";
export const LOW_STOCK_THRESHOLD = 10; // presentaciones disponibles, no unidades dentro de una caja
const o = (branchId: string, slug: string, pres: string, price: number, stock: number, prevPrice?: number, isNew?: boolean, validUntil = "2026-12-13T18:00:00-05:00"): Offer => ({
  branchId, slug, pres, price, stock,
  validFrom: "2026-12-05T08:00:00-05:00", validUntil,
  ...(prevPrice !== undefined ? { prevPrice } : {}),
  ...(isNew ? { isNew } : {}),
});
export const offers: Offer[] = [
  o("dc-vedado", "aceite-girasol-1l", "c12", 55.5, 5),
  o("dc-vedado", "aceite-girasol-1l", "u", 4.9, 40),
  o("dc-vedado", "arroz-grano-largo-25kg", "u", 18.9, 10, 20.5, false, "2026-12-07T18:00:00-05:00"),
  o("dc-vedado", "pollo-entero-kg", "u", 3.4, 50),
  o("dc-vedado", "harina-trigo-50kg", "u", 28.9, 30, undefined, false, "2026-12-08T08:00:00-05:00"),
  o("dc-vedado", "refresco-cola-24u", "u", 22.5, 20, 27, true, "2026-12-07T20:00:00-05:00"),
  o("ab-centro", "aceite-girasol-1l", "c12", 49, 2, 54),
  o("ab-centro", "arroz-grano-largo-25kg", "u", 16.9, 8, 18.4),
  o("ab-centro", "cerveza-artesanal-pack6", "u", 12, 30, 14.5, true, "2026-12-07T17:00:00-05:00"),
  o("ab-centro", "cafe-molido-1kg", "u", 12.5, 15),
  o("gsp-plaza", "pollo-entero-kg", "u", 2.95, 40),
  o("gsp-plaza", "pollo-entero-kg", "c10", 28, 6, 31),
  o("ex-playa", "aceite-girasol-1l", "c12", 52, 6),
  o("ex-playa", "aceite-girasol-1l", "u", 4.5, 60, 5.25, false, "2026-12-08T10:00:00-05:00"),
  o("ex-playa", "pollo-entero-kg", "u", 3.2, 12),
  o("ex-playa", "arroz-grano-largo-25kg", "u", 21, 20),
  o("ex-playa", "aceite-oliva-caja12", "u", 84, 10, undefined, true),
];

/** Solo sucursales de la zona, con existencia y vigencia en el reloj demo. */
export function localOfferGroups(zone: Zone, source: Offer[] = offers, at = DEMO_OFFER_NOW) {
  const now = Date.parse(at);
  const available = source.filter((offer) =>
    findBranch(offer.branchId)?.zone === zone && offer.stock > 0 &&
    Date.parse(offer.validFrom) <= now && Date.parse(offer.validUntil) > now,
  );
  return {
    limited: available.filter((offer) => Date.parse(offer.validUntil) - now <= 48 * 60 * 60 * 1000)
      .sort((a, b) => Date.parse(a.validUntil) - Date.parse(b.validUntil)),
    lowStock: available.filter((offer) => offer.stock <= LOW_STOCK_THRESHOLD)
      .sort((a, b) => a.stock - b.stock),
  };
}

// Interés agregado por zona (búsquedas + vistas de la última semana, ficticio).
export const zoneSignals: Record<Zone, Record<string, number>> = {
  Plaza: { "pollo-entero-kg": 182, "harina-trigo-50kg": 140, "aceite-girasol-1l": 121, "cafe-molido-1kg": 40 },
  "Centro Habana": { "cerveza-artesanal-pack6": 210, "arroz-grano-largo-25kg": 160, "aceite-girasol-1l": 95, "refresco-cola-24u": 30 },
  Playa: { "aceite-girasol-1l": 150, "aceite-oliva-caja12": 88, "pollo-entero-kg": 76 },
};
/** Una tendencia solo se muestra con señal suficiente. */
export const TREND_MIN_SIGNAL = 60;

export function offersFor(slug: string) {
  return offers.filter((x) => x.slug === slug && x.stock > 0);
}

// Cifras de ejemplo del panel por sucursal (no reales).
export type Metrics = { views: number; whatsapp: number; direct: number; confDirect: number; confWhatsapp: number; sales: number; newBuyers: number };
export const demoMetrics: Record<string, Metrics> = {
  "dc-vedado": { views: 1240, whatsapp: 86, direct: 31, confDirect: 22, confWhatsapp: 18, sales: 34, newBuyers: 9 },
  "ab-centro": { views: 860, whatsapp: 64, direct: 12, confDirect: 9, confWhatsapp: 21, sales: 26, newBuyers: 7 },
  "gsp-plaza": { views: 540, whatsapp: 41, direct: 8, confDirect: 6, confWhatsapp: 15, sales: 19, newBuyers: 4 },
  "ex-playa": { views: 990, whatsapp: 72, direct: 19, confDirect: 14, confWhatsapp: 16, sales: 27, newBuyers: 6 },
};

// Tiempos de traslado simulados entre zonas (minutos).
export const travelMinutes: Record<Zone, Record<Zone, number>> = {
  Plaza: { Plaza: 8, "Centro Habana": 15, Playa: 18 },
  "Centro Habana": { Plaza: 15, "Centro Habana": 6, Playa: 25 },
  Playa: { Plaza: 18, "Centro Habana": 25, Playa: 7 },
};
