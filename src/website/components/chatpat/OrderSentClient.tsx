"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Check, CheckCheck, MessageCircle } from "lucide-react";
import { useCartStore } from "@/website/chatpat/cart";
import { buildWhatsAppUrl, formatRupees } from "@/website/chatpat/whatsapp";

export function OrderSentClient() {
  const router = useRouter();
  const params = useSearchParams();
  const clear = useCartStore((s) => s.clear);
  const orderId = params.get("orderId") ?? "—";
  const total = params.get("total");
  const count = params.get("count") ?? "0";

  const continueShopping = () => {
    clear();
    router.push("/");
  };

  return (
    <div className="cp-container flex min-h-[80vh] flex-col items-center justify-center py-12">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-chatpat-whatsapp text-white shadow-chatpat">
          <Check size={56} />
        </div>
        <h1 className="mt-6 font-display text-3xl font-extrabold text-chatpat-ink">Order sent on WhatsApp</h1>
        <p className="mt-2 text-chatpat-muted">
          The Chatpat wholesale desk will confirm stock and the final rate shortly.
        </p>

        <div className="cp-card mt-6 p-5 text-left">
          <Row label="Order ID" value={orderId} />
          <Row
            label="Status"
            value={
              <span className="inline-flex items-center gap-1.5 rounded-full bg-chatpat-yellowsoft px-2.5 py-1 text-xs font-semibold text-chatpat-info">
                <span className="h-1.5 w-1.5 rounded-full bg-chatpat-info" /> Awaiting confirmation
              </span>
            }
          />
          <Row label="Estimated total" value={total ? formatRupees(Number(total)) : "—"} />
          <Row label="Items" value={count} />
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-chatpat-md bg-chatpat-successbg p-3 text-sm text-chatpat-whatsappink">
          <MessageCircle size={18} className="text-chatpat-whatsapp" />
          <span className="flex-1 text-left">Order message delivered to Chatpat Wholesale Desk</span>
          <CheckCheck size={18} className="text-chatpat-whatsapp" />
        </div>

        <div className="mt-6 space-y-3">
          <a
            href={buildWhatsAppUrl(`Hi Chatpat, following up on my order ${orderId}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="cp-btn-whatsapp w-full"
          >
            Open WhatsApp chat
          </a>
          <button onClick={continueShopping} className="cp-btn-outline w-full">
            Continue shopping
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-sm text-chatpat-muted">{label}</span>
      <span className="text-sm font-bold text-chatpat-ink">{value}</span>
    </div>
  );
}
