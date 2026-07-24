import { apiFetch } from "@/api/client";
import type { OrderInput, OrderDTO } from "@/types/orders";

/** Places an order. The server re-prices items, so the returned order holds the trusted totals. */
export async function createOrder(input: OrderInput): Promise<OrderDTO> {
  const data = await apiFetch<{ order: OrderDTO }>("/api/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return data.order;
}
