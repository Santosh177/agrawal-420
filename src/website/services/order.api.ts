"use client";

import type { OrderDTO } from "@/shared/types/orders";
import type { OrderInput, OrderStatus } from "@/shared/lib/validators";
import type { ApiSuccess, ApiError } from "@/shared/lib/api-response";

async function parse<T>(res: Response): Promise<T> {
  const json = (await res.json()) as ApiSuccess<T> | ApiError;
  if (!res.ok || !json.success) {
    throw new Error((json as ApiError)?.error?.message ?? "Request failed");
  }
  return json.data;
}

export const orderApi = {
  async create(input: OrderInput): Promise<OrderDTO> {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    const data = await parse<{ order: OrderDTO }>(res);
    return data.order;
  },

  async updateStatus(id: string, status: OrderStatus): Promise<OrderDTO> {
    const res = await fetch(`/api/orders/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await parse<{ order: OrderDTO }>(res);
    return data.order;
  },

  async setPaymentLink(id: string, paymentLink: string): Promise<OrderDTO> {
    const res = await fetch(`/api/orders/${id}/payment-link`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentLink }),
    });
    const data = await parse<{ order: OrderDTO }>(res);
    return data.order;
  },
};
