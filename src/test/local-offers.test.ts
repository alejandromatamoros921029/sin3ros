import { describe, expect, it } from "vitest";
import { DEMO_OFFER_NOW, findBranch, localOfferGroups, offers, type Offer } from "@/lib/demo/data";

describe("ofertas locales demo", () => {
  it("filtra los dos grupos por la zona activa", () => {
    for (const zone of ["Plaza", "Centro Habana", "Playa"] as const) {
      const groups = localOfferGroups(zone);
      expect(groups.limited.length).toBeGreaterThan(0);
      expect(groups.lowStock.length).toBeGreaterThan(0);
      for (const offer of [...groups.limited, ...groups.lowStock]) expect(findBranch(offer.branchId)?.zone).toBe(zone);
    }
  });
  it("las últimas unidades cuentan presentaciones con un umbral de 10", () => {
    const items = localOfferGroups("Plaza").lowStock;
    expect(items.map((o) => o.stock)).toEqual([5, 6, 10]);
    expect(items.find((o) => o.slug === "aceite-girasol-1l")?.pres).toBe("c12");
    expect(items.some((o) => o.stock > 10)).toBe(false);
  });
  it("las ofertas limitadas vencen dentro de las 48 horas del reloj fijo", () => {
    const items = localOfferGroups("Plaza").limited;
    expect(items.map((o) => o.slug)).toEqual(["arroz-grano-largo-25kg", "refresco-cola-24u", "harina-trigo-50kg"]);
    for (const offer of items) expect(Date.parse(offer.validUntil) - Date.parse(DEMO_OFFER_NOW)).toBeLessThanOrEqual(48 * 3600000);
  });
  it("excluye ofertas agotadas, vencidas y aún no iniciadas, y admite estados vacíos", () => {
    const base = offers[0];
    if (!base) throw new Error("Falta el catálogo demo");
    const unavailable: Offer[] = [
      { ...base, stock: 0 },
      { ...base, validUntil: DEMO_OFFER_NOW },
      { ...base, validFrom: "2026-12-07T12:00:00-05:00" },
    ];
    expect(localOfferGroups("Plaza", unavailable)).toEqual({ limited: [], lowStock: [] });
  });
});