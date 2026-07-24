import { create } from "zustand";
import { listProducts } from "@/api/products";
import { toCatalog, type CatalogProduct } from "@/features/catalog/model";

interface CatalogState {
  products: CatalogProduct[];
  loading: boolean;
  loaded: boolean;
  error: string | null;
  load: (force?: boolean) => Promise<void>;
  byId: (id: string) => CatalogProduct | undefined;
  inCategory: (category: string) => CatalogProduct[];
}

/** Shared catalog cache — fetched once, reused across screens. */
export const useCatalogStore = create<CatalogState>()((set, get) => ({
  products: [],
  loading: false,
  loaded: false,
  error: null,

  load: async (force = false) => {
    if (get().loading || (get().loaded && !force)) return;
    set({ loading: true, error: null });
    try {
      const products = toCatalog(await listProducts());
      set({ products, loaded: true, loading: false });
    } catch (e) {
      set({
        loading: false,
        error: e instanceof Error ? e.message : "Failed to load products",
      });
    }
  },

  byId: (id) => get().products.find((p) => p.id === id),
  inCategory: (category) =>
    get().products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    ),
}));
