/**
 * Catalog view-model for the Chatpat UI.
 *
 * The REST API only returns a lean `ProductDTO` (single price + weight labels).
 * The design needs brand, MRP/discount, ratings, subcategory and wholesale
 * packs. Until the backend grows those fields, we DERIVE them here from the DTO
 * — deterministically, so the same product always looks identical.
 *
 * Everything in this file is a pure function of the DTO. Swap it for real API
 * fields later without touching the screens.
 */
import type { ProductDTO } from "@/types/products";

export type PackKind = "case" | "weight";

export interface Pack {
  id: string;
  label: string; // "250 g" · "12 × ₹5 case"
  kind: PackKind;
  price: number; // selling price for the whole pack
  mrp: number; // struck-through MRP
  perPieceLabel: string; // "₹5 / pc" · "₹6 / 100 g"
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
  rating: number; // 3.8 – 4.9
  reviews: number;
  packs: Pack[];
  defaultPackId: string;
  price: number; // default pack selling price
  mrp: number; // default pack MRP
  discountPct: number;
  stock: number;
  inStock: boolean;
  isFeatured: boolean;
}

// ── deterministic pseudo-random from a string (no Math.random → stable UI) ──
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295; // 0..1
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

/** Brand = leading proper-noun of the name, else a generic. */
function deriveBrand(name: string): string {
  const first = name.trim().split(/\s+/)[0];
  return first.length >= 3 ? first.replace(/[^\w'’-]/g, "") : "Chatpat";
}

const SUBCATS: Record<string, string[]> = {
  namkeen: ["Bhujia", "Sev", "Mixture", "Chana", "Dal"],
  biscuits: ["Glucose", "Cream", "Marie", "Cookies"],
  chips: ["Salted", "Masala", "Wafers"],
  papad: ["Urad", "Moong", "Masala"],
  toffee: ["Candy", "Éclairs", "Lollipop"],
  rusk: ["Elaichi", "Suji", "Toast"],
};

function deriveSubcategory(dto: ProductDTO): string {
  const key = dto.category.toLowerCase();
  const opts = SUBCATS[key];
  return opts ? pick(dto.id + "sub", opts) : "Popular";
}

/** Build the wholesale + weight packs for a product. */
function derivePacks(dto: ProductDTO): Pack[] {
  const discount = 0.08 + hash(dto.id + "d") * 0.22; // 8%–30% off MRP
  const toMrp = (sell: number) => round(sell / (1 - discount));

  const packs: Pack[] = [];

  // Wholesale case packs (B2B) — 12-pouch cases at ₹5 and ₹10 price points.
  const caseSeed = hash(dto.id + "case");
  if (caseSeed > 0.35) {
    for (const pp of caseSeed > 0.7 ? [5, 10] : [5]) {
      const sell = round(pp * 12 * 0.9); // small wholesale saving on the case
      packs.push({
        id: `${dto.id}-case${pp}`,
        label: `12 × ₹${pp} case`,
        kind: "case",
        price: sell,
        mrp: pp * 12,
        perPieceLabel: `₹${pp} / pc`,
      });
    }
  }

  // Weight packs from the DTO (fallback to a sensible default set).
  const weights =
    dto.weightOptions && dto.weightOptions.length
      ? dto.weightOptions
      : ["250 g", "500 g", "1 kg"];
  const anchorG = parseGrams(weights[0]);
  weights.forEach((w) => {
    const g = parseGrams(w);
    // scale base price by weight, with a mild bulk discount for larger sizes.
    const bulk = g > anchorG ? 0.92 : 1;
    const sell = round((dto.price * g) / anchorG * bulk);
    packs.push({
      id: `${dto.id}-${g}`,
      label: w.replace(/(\d)([a-z])/i, "$1 $2"),
      kind: "weight",
      price: sell,
      mrp: toMrp(sell),
      perPieceLabel: `₹${(sell / (g / 100)).toFixed(1)} / 100 g`,
    });
  });

  return packs;
}

export function toCatalogProduct(dto: ProductDTO): CatalogProduct {
  const packs = derivePacks(dto);
  const def = packs[0];
  const rating = +(3.8 + hash(dto.id + "r") * 1.1).toFixed(1);
  const reviews = 12 + Math.floor(hash(dto.id + "rev") * 480);
  const discountPct = def.mrp > def.price ? round((1 - def.price / def.mrp) * 100) : 0;

  return {
    id: dto.id,
    slug: dto.slug,
    name: dto.name,
    brand: deriveBrand(dto.name),
    category: dto.category,
    subcategory: deriveSubcategory(dto),
    description: dto.description,
    images: dto.imageUrl ? [dto.imageUrl] : [],
    rating,
    reviews,
    packs,
    defaultPackId: def.id,
    price: def.price,
    mrp: def.mrp,
    discountPct,
    stock: dto.stock,
    inStock: dto.stock > 0,
    isFeatured: dto.isFeatured,
  };
}

export function toCatalog(list: ProductDTO[]): CatalogProduct[] {
  return list.filter((p) => p.isActive).map(toCatalogProduct);
}

export function findPack(p: CatalogProduct, packId: string): Pack {
  return p.packs.find((k) => k.id === packId) ?? p.packs[0];
}
