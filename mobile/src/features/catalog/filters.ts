import type { CatalogProduct } from "@/features/catalog/model";

export type SortKey =
  | "popularity"
  | "priceAsc"
  | "priceDesc"
  | "newest"
  | "discount";

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "popularity", label: "Popularity" },
  { key: "priceAsc", label: "Price: Low to High" },
  { key: "priceDesc", label: "Price: High to Low" },
  { key: "newest", label: "Newest" },
  { key: "discount", label: "Discount" },
];

export interface Filters {
  brands: string[];
  minRating: number; // 0 = any
  minDiscount: number; // 0 = any
  inStockOnly: boolean;
}

export const EMPTY_FILTERS: Filters = {
  brands: [],
  minRating: 0,
  minDiscount: 0,
  inStockOnly: false,
};

export const RATING_OPTIONS = [4.5, 4.0, 3.5];
export const DISCOUNT_OPTIONS = [10, 20, 30];

/** Number of active filter facets — drives the "filter dot" on the button. */
export function activeFilterCount(f: Filters): number {
  return (
    f.brands.length +
    (f.minRating > 0 ? 1 : 0) +
    (f.minDiscount > 0 ? 1 : 0) +
    (f.inStockOnly ? 1 : 0)
  );
}

export function applyFilters(
  products: CatalogProduct[],
  sort: SortKey,
  f: Filters
): CatalogProduct[] {
  let out = products.filter((p) => {
    if (f.inStockOnly && !p.inStock) return false;
    if (f.minRating && p.rating < f.minRating) return false;
    if (f.minDiscount && p.discountPct < f.minDiscount) return false;
    if (f.brands.length && !f.brands.includes(p.brand)) return false;
    return true;
  });

  out = [...out];
  switch (sort) {
    case "priceAsc":
      out.sort((a, b) => a.price - b.price);
      break;
    case "priceDesc":
      out.sort((a, b) => b.price - a.price);
      break;
    case "discount":
      out.sort((a, b) => b.discountPct - a.discountPct);
      break;
    case "newest":
      out.reverse();
      break;
    case "popularity":
    default:
      out.sort((a, b) => b.rating - a.rating);
  }
  return out;
}
