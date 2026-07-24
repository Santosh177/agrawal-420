import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { CartItem } from "@/features/cart/types";

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, packId: string, quantity: number) => void;
  removeItem: (productId: string, packId: string) => void;
  clear: () => void;
  subtotal: () => number;
  totalCount: () => number;
  quantityOf: (productId: string, packId: string) => number;
}

/** A cart line is unique per product + pack (design rule). */
function lineKey(productId: string, packId: string): string {
  return `${productId}__${packId}`;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const key = lineKey(item.productId, item.packId);
          const existing = state.items.find(
            (i) => lineKey(i.productId, i.packId) === key
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                lineKey(i.productId, i.packId) === key
                  ? {
                      ...i,
                      quantity: Math.min(
                        i.quantity + item.quantity,
                        i.maxStock || Infinity
                      ),
                    }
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
                ? {
                    ...i,
                    quantity: Math.min(
                      Math.max(0, quantity),
                      i.maxStock || Infinity
                    ),
                  }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      removeItem: (productId, packId) =>
        set((state) => ({
          items: state.items.filter(
            (i) => lineKey(i.productId, i.packId) !== lineKey(productId, packId)
          ),
        })),

      clear: () => set({ items: [] }),

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      totalCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      quantityOf: (productId, packId) =>
        get().items.find(
          (i) => lineKey(i.productId, i.packId) === lineKey(productId, packId)
        )?.quantity ?? 0,
    }),
    {
      name: "chatpat-cart",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
