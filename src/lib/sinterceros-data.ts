export type VerificationLevel = "verified" | "plus" | "partner" | "premium" | "elite";

export type Business = {
  slug: string;
  name: string;
  city: string;
  level: VerificationLevel;
  rating: number;
  productsCount: number;
  yearsActive: number;
  responseTime: string;
};

import type { LucideIcon } from "lucide-react";
import { TrendingUp, Package, Tag, Award, Truck, Sparkles, Crown } from "lucide-react";

export type Product = {
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  image: string;
  price: number;
  oldPrice?: number;
  unit: string;
  stock: number;
  rating: number;
  reviews: number;
  searches: number;
  business: Business;
  badges: Array<
    | "trending"
    | "wholesale"
    | "deal"
    | "topSeller"
    | "delivery"
    | "new"
    | "topVendor"
  >;
  wholesale?: { minQty: number; volumePrice: number; savingsPct: number };
  deal?: { endsAt: string; soldPct: number; stockLeft: number };
};

const img = (q: string, w = 1000, h = 1000) =>
  `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const businesses: Record<string, Business> = {
  elExito: {
    slug: "almacenes-el-exito",
    name: "Almacenes El Éxito",
    city: "La Habana",
    level: "plus",
    rating: 4.8,
    productsCount: 312,
    yearsActive: 4,
    responseTime: "< 2 h",
  },
  central: {
    slug: "distribuidora-central",
    name: "Distribuidora Central",
    city: "Santa Clara",
    level: "elite",
    rating: 4.9,
    productsCount: 1284,
    yearsActive: 7,
    responseTime: "< 1 h",
  },
  cervLocal: {
    slug: "cerveceria-local",
    name: "Cervecería del Puerto",
    city: "La Habana",
    level: "premium",
    rating: 4.7,
    productsCount: 48,
    yearsActive: 3,
    responseTime: "< 3 h",
  },
  granja: {
    slug: "granja-san-pedro",
    name: "Granja San Pedro",
    city: "Pinar del Río",
    level: "elite",
    rating: 4.9,
    productsCount: 86,
    yearsActive: 6,
    responseTime: "< 1 h",
  },
  abasto: {
    slug: "mercado-abasto",
    name: "Mercado Abasto",
    city: "Holguín",
    level: "partner",
    rating: 4.6,
    productsCount: 540,
    yearsActive: 5,
    responseTime: "< 4 h",
  },
  caribe: {
    slug: "importadora-del-caribe",
    name: "Importadora del Caribe",
    city: "Matanzas",
    level: "premium",
    rating: 4.8,
    productsCount: 920,
    yearsActive: 8,
    responseTime: "< 2 h",
  },
  diamante: {
    slug: "carnicos-el-diamante",
    name: "Cárnicos El Diamante",
    city: "La Habana",
    level: "verified",
    rating: 4.5,
    productsCount: 64,
    yearsActive: 2,
    responseTime: "< 6 h",
  },
  cafeAlt: {
    slug: "cafe-altura",
    name: "Café de Altura",
    city: "Santiago de Cuba",
    level: "elite",
    rating: 4.95,
    productsCount: 22,
    yearsActive: 9,
    responseTime: "< 1 h",
  },
};

export const products: Product[] = [
  {
    slug: "aceite-girasol-1l",
    name: "Aceite de Girasol Refinado 1L",
    category: "Alimentos",
    subcategory: "Aceites",
    image: img("photo-1474979266404-7eaacbcd87c5"),
    price: 4.5,
    oldPrice: 5.25,
    unit: "Botella",
    stock: 42,
    rating: 4.7,
    reviews: 318,
    searches: 2480,
    business: businesses.elExito,
    badges: ["trending", "delivery"],
  },
  {
    slug: "harina-trigo-50kg",
    name: "Harina de Trigo · Saco 50 kg",
    category: "Alimentos",
    subcategory: "Granos",
    image: img("photo-1568254183919-78a4f43a2877"),
    price: 28.9,
    unit: "Saco 50 kg",
    stock: 280,
    rating: 4.9,
    reviews: 92,
    searches: 3120,
    business: businesses.central,
    badges: ["wholesale", "topVendor", "delivery"],
    wholesale: { minQty: 10, volumePrice: 26.5, savingsPct: 8 },
  },
  {
    slug: "cerveza-artesanal-pack6",
    name: "Cerveza Artesanal Lager · Pack 6",
    category: "Bebidas",
    subcategory: "Cervezas",
    image: img("photo-1608270586620-248524c67de9"),
    price: 12.0,
    oldPrice: 18.5,
    unit: "Pack 6",
    stock: 36,
    rating: 4.8,
    reviews: 211,
    searches: 5200,
    business: businesses.cervLocal,
    badges: ["deal", "trending"],
    deal: { endsAt: "2026-05-22T00:00:00Z", soldPct: 72, stockLeft: 36 },
  },
  {
    slug: "pollo-entero-kg",
    name: "Pollo Entero Premium (kg)",
    category: "Alimentos",
    subcategory: "Carnes",
    image: img("photo-1604503468506-a8da13d82791"),
    price: 3.15,
    unit: "Kilogramo",
    stock: 540,
    rating: 4.9,
    reviews: 1024,
    searches: 9840,
    business: businesses.granja,
    badges: ["topSeller", "topVendor", "delivery"],
  },
  {
    slug: "cafe-molido-1kg",
    name: "Café de Altura Molido · 1 kg",
    category: "Alimentos",
    subcategory: "Café",
    image: img("photo-1559056199-641a0ac8b55e"),
    price: 12.5,
    oldPrice: 15.0,
    unit: "Bolsa 1 kg",
    stock: 88,
    rating: 4.95,
    reviews: 412,
    searches: 2810,
    business: businesses.cafeAlt,
    badges: ["trending", "topVendor"],
  },
  {
    slug: "aceite-oliva-caja12",
    name: "Aceite de Oliva Extra Virgen · Caja 12u",
    category: "Alimentos",
    subcategory: "Aceites",
    image: img("photo-1474979266404-7eaacbcd87c5"),
    price: 84.0,
    unit: "Caja 12 botellas",
    stock: 64,
    rating: 4.8,
    reviews: 56,
    searches: 1840,
    business: businesses.caribe,
    badges: ["wholesale", "delivery"],
    wholesale: { minQty: 2, volumePrice: 7.0, savingsPct: 12 },
  },
  {
    slug: "arroz-grano-largo-25kg",
    name: "Arroz Grano Largo · Saco 25 kg",
    category: "Alimentos",
    subcategory: "Granos",
    image: img("photo-1586201375761-83865001e31c"),
    price: 18.4,
    oldPrice: 22.0,
    unit: "Saco 25 kg",
    stock: 410,
    rating: 4.7,
    reviews: 188,
    searches: 4210,
    business: businesses.abasto,
    badges: ["deal", "wholesale"],
    deal: { endsAt: "2026-05-22T00:00:00Z", soldPct: 58, stockLeft: 410 },
    wholesale: { minQty: 5, volumePrice: 16.9, savingsPct: 8 },
  },
  {
    slug: "refresco-cola-24u",
    name: "Refresco Cola · Caja 24 unidades",
    category: "Bebidas",
    subcategory: "Refrescos",
    image: img("photo-1581636625402-29b2a704ef13"),
    price: 22.5,
    oldPrice: 27.0,
    unit: "Caja 24",
    stock: 120,
    rating: 4.6,
    reviews: 142,
    searches: 3600,
    business: businesses.central,
    badges: ["deal", "new"],
    deal: { endsAt: "2026-05-22T00:00:00Z", soldPct: 41, stockLeft: 120 },
  },
];

export const categories: Array<{
  name: string;
  icon: LucideIcon;
  count: number;
  subs: string[];
  accent: "coral" | "amber" | "teal" | "blue";
}> = [
  { name: "Alimentos", icon: Package, count: 4820, accent: "coral", subs: ["Carnes", "Embutidos", "Congelados", "Lácteos", "Granos"] },
  { name: "Bebidas", icon: Package, count: 1240, accent: "amber", subs: ["Refrescos", "Cervezas", "Aguas", "Jugos"] },
  { name: "Ferretería", icon: Package, count: 980, accent: "blue", subs: ["Herramientas", "Electricidad", "Pinturas", "Fontanería"] },
  { name: "Limpieza", icon: Package, count: 612, accent: "teal", subs: ["Detergentes", "Desinfectantes", "Higiene"] },
  { name: "Hogar", icon: Package, count: 480, accent: "coral", subs: ["Muebles", "Decoración", "Cocina"] },
  { name: "Tecnología", icon: Package, count: 320, accent: "blue", subs: ["Audio", "Accesorios", "Pequeños electros"] },
];

export const verificationMeta: Record<
  VerificationLevel,
  { label: string; dot: string; ring: string; text: string }
> = {
  verified: { label: "Verificado", dot: "bg-success", ring: "ring-success/20", text: "text-success" },
  plus: { label: "Verificado Plus", dot: "bg-teal", ring: "ring-teal/20", text: "text-teal" },
  partner: { label: "Partner Tecopos", dot: "bg-blue-brand", ring: "ring-blue-brand/20", text: "text-blue-brand" },
  premium: { label: "Premium", dot: "bg-amber", ring: "ring-amber/20", text: "text-amber" },
  elite: { label: "Elite Vendor", dot: "bg-coral", ring: "ring-coral/20", text: "text-coral" },
};

export const badgeMeta: Record<
  Product["badges"][number],
  { label: string; Icon: LucideIcon; className: string }
> = {
  trending: { label: "Tendencia", Icon: TrendingUp, className: "bg-foreground text-background" },
  wholesale: { label: "Mayorista", Icon: Package, className: "bg-foreground text-background" },
  deal: { label: "Oferta", Icon: Tag, className: "bg-foreground text-background" },
  topSeller: { label: "Más vendido", Icon: Award, className: "bg-foreground text-background" },
  delivery: { label: "Entrega", Icon: Truck, className: "bg-background text-foreground ring-1 ring-border" },
  new: { label: "Nuevo", Icon: Sparkles, className: "bg-foreground text-background" },
  topVendor: { label: "Top vendedor", Icon: Crown, className: "bg-foreground text-background" },
};

export const marketInsights = [
  { delta: "+42%", label: "Harina de Trigo", note: "en búsquedas esta semana", tone: "teal" as const },
  { delta: "8.4k", label: "Pollo Troceado", note: "ventas por día en tu zona", tone: "coral" as const },
  { delta: "Top 1", label: "Aceite Vegetal", note: "categoría mayorista", tone: "amber" as const },
  { delta: "+250", label: "Cerveza Nacional", note: "nuevas ofertas hoy", tone: "blue" as const },
];

export const tickerItems = [
  { color: "coral", label: "Harina", value: "+42.3% búsquedas" },
  { color: "teal", label: "Mayoristas", value: "214 negocios nuevos" },
  { color: "amber", label: "Tendencia", value: "Aceite Vegetal lidera" },
  { color: "blue", label: "Pollo", value: "Producto #1 esta semana" },
  { color: "coral", label: "Cerveza", value: "Pico de búsquedas 21:00" },
  { color: "teal", label: "Café", value: "+18% mayoristas" },
];

export function findProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
export function findBusiness(slug: string) {
  return Object.values(businesses).find((b) => b.slug === slug);
}