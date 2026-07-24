export const BUSINESS_WHATSAPP_NUMBER = "919024049231";

export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export interface DeliveryDetails {
  shopName: string;
  contactName: string;
  mobile: string;
  address: string;
  city: string;
  pincode: string;
}

export const EMPTY_DELIVERY: DeliveryDetails = {
  shopName: "",
  contactName: "",
  mobile: "",
  address: "",
  city: "",
  pincode: "",
};

export interface ChatpatOrderLine {
  name: string;
  packLabel: string;
  quantity: number;
  lineTotal: number;
}

export function isDeliveryComplete(d: DeliveryDetails): boolean {
  return (
    d.shopName.trim() !== "" &&
    d.contactName.trim() !== "" &&
    /^\d{10}$/.test(d.mobile.trim()) &&
    d.address.trim() !== "" &&
    d.city.trim() !== "" &&
    /^\d{6}$/.test(d.pincode.trim())
  );
}

export function buildChatpatOrderMessage(
  lines: ChatpatOrderLine[],
  itemCount: number,
  estTotal: number,
  d: DeliveryDetails
): string {
  const itemLines = lines
    .map((l, i) => `${i + 1}. ${l.name} — ${l.packLabel} × ${l.quantity} = ${formatRupees(l.lineTotal)}`)
    .join("\n");
  return [
    "Hello Chatpat 👋 I would like to place a wholesale order:",
    "",
    itemLines,
    "",
    `Items: ${itemCount} | Est. total: ${formatRupees(estTotal)}`,
    "",
    `Deliver to: ${d.shopName}, ${d.contactName} · ${d.mobile}, ${d.address}, ${d.city}, ${d.pincode}`,
    "",
    "Please confirm stock & final rate. Thank you!",
  ].join("\n");
}

export function buildWhatsAppUrl(message: string, to: string = BUSINESS_WHATSAPP_NUMBER): string {
  const number = to.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
