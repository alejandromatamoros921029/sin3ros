import { describe, expect, it } from "vitest";
import { computeOptions, simulateRoute } from "@/lib/demo/optimizer";
import { sampleList } from "@/lib/demo/store";

describe("opciones de compra", () => {
  it("Menos paradas cubre la lista de ejemplo con una sola sucursal", () => {
    const { fewestStops } = computeOptions(sampleList, "Plaza", "recogida");
    expect(fewestStops?.branches.length).toBe(1);
    expect(fewestStops?.coverage).toBe(1);
  });
  it("Menor costo usa más de una sucursal y cuesta menos", () => {
    const { fewestStops, lowestCost } = computeOptions(sampleList, "Plaza", "recogida");
    expect(lowestCost!.branches.length).toBeGreaterThan(1);
    expect(lowestCost!.total).toBeLessThan(fewestStops!.total);
  });
  it("nunca asigna por encima del tope ni de la existencia", () => {
    const list = [{ slug: "arroz-grano-largo-25kg", pres: "u", ideal: 30, cap: 19 }];
    const { lowestCost } = computeOptions(list, "Plaza", "recogida");
    const lines = lowestCost!.branches.flatMap((b) => b.lines);
    expect(lines.every((l) => l.price <= 19)).toBe(true);
    expect(lines.reduce((s, l) => s + l.qty, 0)).toBe(18); // 10 + 8 existencias
    expect(lowestCost!.items[0]!.missing).toBe(12);
    expect(lowestCost!.items[0]!.overCap).toBe(true);
    expect(lowestCost!.partial).toBe(true);
  });
  it("a domicilio cobra la entrega una vez por sucursal y solo con cobertura de zona", () => {
    const { lowestCost } = computeOptions(sampleList, "Playa", "domicilio");
    expect(lowestCost!.branches.every((b) => b.branch.deliveryZones.includes("Playa"))).toBe(true);
    expect(lowestCost!.delivery).toBe(lowestCost!.branches.reduce((s, b) => s + b.branch.deliveryFee, 0));
    expect(lowestCost!.total).toBeCloseTo(lowestCost!.goods + lowestCost!.delivery);
  });
  it("el recorrido simulado tiene una parada por sucursal", () => {
    const { lowestCost } = computeOptions(sampleList, "Plaza", "recogida");
    expect(simulateRoute(lowestCost!.branches, "Plaza").length).toBe(lowestCost!.branches.length);
  });
});
