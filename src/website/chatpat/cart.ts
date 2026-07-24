"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: string;
  name: string;
  brand: string;
  slug: string;
  imageUrl: string;
  packId: string;
  packLabel: string;
  price: number;
  mrp: number;
  quantity: number;
  maxStock: number;
}

interface CartState {
  items: CartItem[];
  hydrated: boolean;
  setHydrated: () => void;
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, packId: string, quantity: number) => void;
  removeItem: (productId: string, packId: string) => void;
  clear: () => void;
  totalCount: () => number;
  quantityOf: (productId: string, packId: string) => number;
}

const lineKey = (productId: string, packId: string) => `${productId}__${packId}`;

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      hydrated: false,
      setHydrated: () => set({ hydrated: true }),

      addItem: (item) =>
        set((state) => {
          const key = lineKey(item.productId, item.packId);
          const existing = state.items.find((i) => lineKey(i.productId, i.packId) === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                lineKey(i.productId, i.packId) === key
                  ? { ...i, quantity: Math.min(i.quantity + item.quantity, i.maxStock || Infinity) }
                  : i
              ),
            };
          }
          return { items: [...state.items, item] };
        }),

      updateQuantity: (productId, packId, quantity) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              lineKey(i.productId, i.packId) === lineKey(productId, packId)
                ? { ...i, quantity: Math.min(Math.max(0, quantity), i.maxStock || Infinity) }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      removeItem: (productId, packId) =>
        set((state) => ({
          items: state.items.filter((i) => lineKey(i.productId, i.packId) !== lineKey(productId, packId)),
        })),

      clear: () => set({ items: [] }),
      totalCount: () => get().items.reduce((s, i) => s + i.quantity, 0),
      quantityOf: (productId, packId) =>
        get().items.find((i) => lineKey(i.productId, i.packId) === lineKey(productId, packId))?.quantity ?? 0,
    }),
    {
      name: "chatpat-web-cart",
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    }
  )
);
