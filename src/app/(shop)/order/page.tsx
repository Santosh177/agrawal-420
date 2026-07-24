"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCheck, MessageCircle } from "lucide-react";
import { useCartStore } from "@/website/chatpat/cart";
import { computeBill } from "@/website/chatpat/bill";
import {
  buildChatpatOrderMessage,
  buildWhatsAppUrl,
  EMPTY_DELIVERY,
  formatRupees,
  isDeliveryComplete,
  type DeliveryDetails,
} from "@/website/chatpat/whatsapp";
import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { useToast } from "@/website/components/chatpat/ChatpatProviders";

export default function OrderPage() {
  const router = useRouter();
  const toast = useToast();
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const [d, setD] = useState<DeliveryDetails>(EMPTY_DELIVERY);
  const bill = computeBill(items);

  const lines = useMemo(
    () => items.map((i) => ({ name: i.name, packLabel: i.packLabel, quantity: i.quantity, lineTotal: i.price * i.quantity })),
    [items]
  );
  const message = useMemo(() => buildChatpatOrderMessage(lines, bill.itemCount, bill.total, d), [lines, bill.itemCount, bill.total, d]);
  const complete = isDeliveryComplete(d);
  const set = (patch: Partial<DeliveryDetails>) => setD((prev) => ({ ...prev, ...patch }));

  const send = () => {
    if (!complete) {
      toast("Please fill your delivery details", "error");
      return;
    }
    const orderId = `CHT${Date.now().toString().slice(-6)}`;
    toast("Opening WhatsApp…", "info");
    window.open(buildWhatsAppUrl(message), "_blank");
    router.push(`/order-sent?orderId=${orderId}&total=${bill.total}&count=${bill.itemCount}`);
  };

  if (hydrated && items.length === 0) {
    return (
      <div>
        <MobileHeader variant="back" title="Place order" showCart={false} />
        <div className="cp-container flex min-h-[50vh] flex-col items-center justify-center text-center">
          <p className="text-chatpat-muted">Your cart is empty.</p>
          <Link href="/" className="cp-btn-primary mt-4">Explore snacks</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 md:pb-0">
      <MobileHeader variant="back" title="Place order" showCart={false} />

      <div className="cp-container pt-2 md:pt-8">
        <h1 className="mb-6 hidden font-display text-3xl font-extrabold text-chatpat-ink md:block">Place order</h1>

        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          {/* Left: desk + form */}
          <div>
            <div className="flex items-center gap-3 rounded-chatpat-lg bg-chatpat-successbg p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-chatpat-whatsapp text-white"><MessageCircle size={22} /></span>
              <div>
                <p className="text-xs text-chatpat-whatsappink">Order goes to</p>
                <p className="font-display text-lg font-bold text-chatpat-ink">Chatpat Wholesale Desk</p>
                <p className="text-xs text-chatpat-muted">Confirms stock, final rate &amp; delivery on WhatsApp</p>
              </div>
            </div>

            <h2 className="mb-3 mt-6 font-display text-xl font-bold text-chatpat-ink">Delivery details</h2>
            <div className="mt-3 space-y-3">
              <Field label="Shop name" value={d.shopName} onChange={(v) => set({ shopName: v })} placeholder="e.g. Sharma Kirana Store" />
              <Field label="Contact name" value={d.contactName} onChange={(v) => set({ contactName: v })} placeholder="Your name" />
              <Field label="Mobile number" value={d.mobile} onChange={(v) => set({ mobile: v.replace(/\D/g, "").slice(0, 10) })} placeholder="10-digit mobile" inputMode="numeric" />
              <div>
                <label className="mb-1.5 block text-sm font-medium text-chatpat-ink">Shop address</label>
                <textarea className="cp-input h-20 resize-none" value={d.address} onChange={(e) => set({ address: e.target.value })} placeholder="Street, area, landmark" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="City" value={d.city} onChange={(v) => set({ city: v })} placeholder="City" />
                <Field label="Pincode" value={d.pincode} onChange={(v) => set({ pincode: v.replace(/\D/g, "").slice(0, 6) })} placeholder="6-digit" inputMode="numeric" />
              </div>
            </div>
          </div>

          {/* Right: preview + summary */}
          <div className="space-y-6 md:sticky md:top-24">
            <div>
              <h2 className="mb-3 font-display text-xl font-bold text-chatpat-ink">Order message preview</h2>
              <div className="rounded-chatpat-lg bg-[#E7F1E8] p-3">
                <div className="cp-card rounded-tl-sm p-4">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-chatpat-ink">{message}</p>
                  <p className="mt-2 text-right text-xs text-chatpat-muted">
                    {complete ? "Ready to send" : "Fill details to complete"} <CheckCheck size={12} className="ml-0.5 inline text-chatpat-whatsapp" />
                  </p>
                </div>
              </div>
            </div>

            <div className="cp-card p-5">
              <Row label={`Items (${bill.itemCount})`} value={formatRupees(bill.subtotal)} />
              <Row label="GST (5%)" value={formatRupees(bill.gst)} />
              <Row label="Delivery" value={bill.freeDelivery ? "FREE" : formatRupees(bill.delivery)} />
              <div className="my-2 h-px bg-chatpat-border" />
              <Row label="Estimated total" value={formatRupees(bill.total)} bold />
            </div>

            <button onClick={send} disabled={!complete} className="cp-btn-whatsapp hidden w-full md:inline-flex">
              {complete ? "Send on WhatsApp" : "Fill delivery details to send"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sticky send */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-chatpat-border bg-white px-4 py-3 shadow-chatpat md:hidden">
        <button onClick={send} disabled={!complete} className="cp-btn-whatsapp w-full">
          {complete ? "Send on WhatsApp" : "Fill delivery details to send"}
        </button>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  inputMode?: "text" | "numeric";
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-chatpat-ink">{label}</label>
      <input className="cp-input" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} inputMode={inputMode} />
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className={bold ? "font-display text-base font-bold text-chatpat-ink" : "text-sm text-chatpat-muted"}>{label}</span>
      <span className={bold ? "font-display text-lg font-bold text-chatpat-ink" : "text-sm font-medium text-chatpat-ink"}>{value}</span>
    </div>
  );
}
