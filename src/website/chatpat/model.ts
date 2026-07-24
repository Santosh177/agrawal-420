/**
 * Chatpat catalog view-model (web) — mirrors the mobile app.
 *
 * Derives brand, MRP/discount, ratings, subcategory and wholesale packs from a
 * lean product record. Deterministic, so a product always looks identical.
 * Currently fed by hardcoded data (see catalog.ts); swap the source for a real
 * API later without touching the UI.
 */

export interface ProductSeed {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  imageUrl: string;
  price: number;
  weightOptions: string[];
  stock: number;
  isFeatured: boolean;
}

export type PackKind = "case" | "weight";

export interface Pack {
  id: string;
  label: string;
  kind: PackKind;
  price: number;
  mrp: number;
  perPieceLabel: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  description: string;
  images: string[];
  rating: number;
  reviews: number;
  packs: Pack[];
  defaultPackId: string;
  price: number;
  mrp: number;
  discountPct: number;
  stock: number;
  inStock: boolean;
  isFeatured: boolean;
}

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function pick<T>(seed: string, arr: T[]): T {
  return arr[Math.floor(hash(seed) * arr.length) % arr.length];
}

function parseGrams(label: string): number {
  const m = label.toLowerCase().match(/([\d.]+)\s*(kg|g)/);
  if (!m) return 250;
  const n = parseFloat(m[1]);
  return m[2] === "kg" ? n * 1000 : n;
}

const round = (n: number) => Math.round(n);

function deriveBrand(name: string): string {
  const first = name.trim().split(/\s+/)[0];
  return first.length >= 3 ? first.replace(/[^\w'’-]/g, "") : "Chatpat";
}

const SUBCATS: Record<string, string[]> = {
  namkeen: ["Bhujia", "Sev", "Mixture", "Chana", "Dal"],
  bhujia: ["Aloo", "Plain", "Masala"],
  sev: ["Fine", "Ratlami", "Masala"],
  mixture: ["Classic", "Navratan", "Spicy"],
  dal: ["Moong", "Chana", "Masala"],
  nuts: ["Peanut", "Cashew", "Masala"],
  biscuits: ["Glucose", "Cream", "Marie", "Cookies"],
  chips: ["Salted", "Masala", "Wafers"],
  papad: ["Urad", "Moong", "Masala"],
  toffee: ["Candy", "Éclairs", "Lollipop"],
  rusk: ["Elaichi", "Suji", "Toast"],
};

function deriveSubcategory(seed: ProductSeed): string {
  const opts = SUBCATS[seed.category.toLowerCase()];
  return opts ? pick(seed.id + "sub", opts) : "Popular";
}

function derivePacks(seed: ProductSeed): Pack[] {
  const discount = 0.08 + hash(seed.id + "d") * 0.22;
  const toMrp = (sell: number) => round(sell / (1 - discount));
  const packs: Pack[] = [];

  const caseSeed = hash(seed.id + "case");
  if (caseSeed > 0.35) {
    for (const pp of caseSeed > 0.7 ? [5, 10] : [5]) {
      const sell = round(pp * 12 * 0.9);
      packs.push({
        id: `${seed.id}-case${pp}`,
        label: `12 × ₹${pp} case`,
        kind: "case",
        price: sell,
        mrp: pp * 12,
        perPieceLabel: `₹${pp} / pc`,
      });
    }
  }

  const weights = seed.weightOptions?.length ? seed.weightOptions : ["250 g", "500 g", "1 kg"];
  const anchorG = parseGrams(weights[0]);
  weights.forEach((w) => {
    const g = parseGrams(w);
    const bulk = g > anchorG ? 0.92 : 1;
    const sell = round(((seed.price * g) / anchorG) * bulk);
    packs.push({
      id: `${seed.id}-${g}`,
      label: w.replace(/(\d)([a-z])/i, "$1 $2"),
      kind: "weight",
      price: sell,
      mrp: toMrp(sell),
      perPieceLabel: `₹${(sell / (g / 100)).toFixed(1)} / 100 g`,
    });
  });

  return packs;
}

export function toCatalogProduct(seed: ProductSeed): CatalogProduct {
  const packs = derivePacks(seed);
  const def = packs[0];
  const rating = +(3.8 + hash(seed.id + "r") * 1.1).toFixed(1);
  const reviews = 12 + Math.floor(hash(seed.id + "rev") * 480);
  const discountPct = def.mrp > def.price ? round((1 - def.price / def.mrp) * 100) : 0;

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    brand: deriveBrand(seed.name),
    category: seed.category,
    subcategory: deriveSubcategory(seed),
    description: seed.description,
    images: seed.imageUrl ? [seed.imageUrl] : [],
    rating,
    reviews,
    packs,
    defaultPackId: def.id,
    price: def.price,
    mrp: def.mrp,
    discountPct,
    stock: seed.stock,
    inStock: seed.stock > 0,
    isFeatured: seed.isFeatured,
  };
}

export function findPack(p: CatalogProduct, packId: string): Pack {
  return p.packs.find((k) => k.id === packId) ?? p.packs[0];
}
