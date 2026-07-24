export type OrderStatus =
  | "New"
  | "Confirmed"
  | "Payment Link Sent"
  | "Paid"
  | "Packed"
  | "Delivered"
  | "Cancelled";

export interface OrderItemInput {
  productId: string;
  name: string;
  weight: string;
  quantity: number;
  price: number;
}

export interface OrderInput {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  notes?: string;
  items: OrderItemInput[];
}

export interface OrderItemDTO extends OrderItemInput {}

export interface OrderDTO {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  notes: string;
  items: OrderItemDTO[];
  subtotal: number;
  status: OrderStatus;
  paymentLink?: string;
  createdAt: string;
  updatedAt: string;
}
