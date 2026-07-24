import type { CartItem } from "@/features/cart/types";

/** Free delivery once the discounted subtotal reaches this. */
export const FREE_DELIVERY_THRESHOLD = 999;
export const DELIVERY_FEE = 49;
export const GST_RATE = 0.05;

export interface Bill {
  itemTotalMrp: number; // Σ mrp × qty
  wholesaleDiscount: number; // Σ (mrp − price) × qty
  subtotal: number; // Σ price × qty  (= itemTotalMrp − wholesaleDiscount)
  gst: number; // 5% of subtotal
  delivery: number; // 0 when free
  freeDelivery: boolean;
  amountToFreeDelivery: number; // ₹ left to unlock free delivery
  total: number; // estimated total
  itemCount: number;
}

/**
 * Bill math per the design's business rules:
 *   item total (MRP) − wholesale discount + delivery + GST(5%) = estimated total.
 * All prices are indicative; the wholesale desk confirms the final rate.
 */
export function computeBill(items: CartItem[]): Bill {
  let itemTotalMrp = 0;
  let subtotal = 0;
  let itemCount = 0;

  for (const i of items) {
    itemTotalMrp += i.mrp * i.quantity;
    subtotal += i.price * i.quantity;
    itemCount += i.quantity;
  }

  const wholesaleDiscount = itemTotalMrp - subtotal;
  const gst = Math.round(subtotal * GST_RATE);
  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;
  const delivery = freeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + gst + delivery;

  return {
    itemTotalMrp,
    wholesaleDiscount,
    subtotal,
    gst,
    delivery,
    freeDelivery,
    amountToFreeDelivery: Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal),
    total,
    itemCount,
  };
}
