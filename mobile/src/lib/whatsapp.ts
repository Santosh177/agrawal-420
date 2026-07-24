import { Linking } from "react-native";
import { BUSINESS_WHATSAPP_NUMBER } from "@/lib/config";
import { formatRupees } from "@/lib/format";

export interface WhatsAppOrderItem {
  name: string;
  weight: string;
  quantity: number;
  price: number;
}

export interface WhatsAppCustomer {
  name: string;
  phone: string;
  address: string;
  notes?: string;
}

/** Builds the customer order message sent from checkout. Ported from the web app. */
export function buildOrderMessage(
  items: WhatsAppOrderItem[],
  subtotal: number,
  customer: WhatsAppCustomer
): string {
  const itemLines = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} - ${item.weight} - Qty ${item.quantity} - ${formatRupees(
          item.price * item.quantity
        )}`
    )
    .join("\n");

  return [
    "Hello Namkeen 420, I want to order:",
    "",
    "Order Items:",
    itemLines,
    "",
    `Subtotal: ${formatRupees(subtotal)}`,
    "",
    "Customer Details:",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Address: ${customer.address}`,
    `Notes: ${customer.notes ?? ""}`,
    "",
    "Please confirm availability and send payment link.",
  ].join("\n");
}

function normalizeNumber(raw: string): string {
  return raw.replace(/\D/g, "");
}

/** Builds a wa.me deep link to the business number. */
export function buildWhatsAppUrl(message: string, to?: string): string {
  const number = normalizeNumber(to ?? BUSINESS_WHATSAPP_NUMBER);
  const encoded = encodeURIComponent(message);
  return number
    ? `https://wa.me/${number}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

/** Opens WhatsApp (or the browser fallback) with the prefilled order message. */
export async function openWhatsApp(message: string, to?: string): Promise<void> {
  await Linking.openURL(buildWhatsAppUrl(message, to));
}
