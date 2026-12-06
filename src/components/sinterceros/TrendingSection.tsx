import { products } from "@/lib/sinterceros-data";
import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./SectionHeader";

export function TrendingSection() {
  const items = products.filter((p) => p.badges.includes("trending")).concat(products).slice(0, 8);
  return (
    <section className="mx-auto max-w-7xl px-3 sm:px-6 pt-2 pb-10 sm:pb-16">
      <SectionHeader
        title="Tendencias"
        subtitle="Lo más buscado en tu zona en las últimas 24 horas"
      />
      <div className="-mx-3 sm:mx-0 overflow-x-auto scrollbar-hide">
        <div className="grid grid-cols-2 gap-2.5 px-3 sm:px-0 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <div key={p.slug}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}