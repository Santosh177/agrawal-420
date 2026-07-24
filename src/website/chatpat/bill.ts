import type { CartItem } from "@/website/chatpat/cart";

export const FREE_DELIVERY_THRESHOLD = 999;
export const DELIVERY_FEE = 49;
export const GST_RATE = 0.05;

export interface Bill {
  itemTotalMrp: number;
  wholesaleDiscount: number;
  subtotal: number;
  gst: number;
  delivery: number;
  freeDelivery: boolean;
  amountToFreeDelivery: number;
  total: number;
  itemCount: number;
}

/** item total (MRP) − wholesale discount + delivery + GST(5%) = estimated total. */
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
