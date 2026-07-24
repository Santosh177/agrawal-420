"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCartStore } from "@/website/chatpat/cart";
import { computeBill } from "@/website/chatpat/bill";
import { formatRupees } from "@/website/chatpat/whatsapp";
import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { QuantityStepper } from "@/website/components/chatpat/primitives";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const hydrated = useCartStore((s) => s.hydrated);
  const update = useCartStore((s) => s.updateQuantity);
  const remove = useCartStore((s) => s.removeItem);
  const bill = computeBill(items);

  if (hydrated && items.length === 0) {
    return (
      <div>
        <MobileHeader variant="back" title="My cart" showCart={false} />
        <div className="cp-container flex min-h-[60vh] flex-col items-center justify-center text-center">
          <span className="text-6xl">🛒</span>
          <h1 className="mt-4 font-display text-2xl font-bold text-chatpat-ink">Your cart is empty</h1>
          <p className="mt-1 text-chatpat-muted">Add some wholesale snacks to get started.</p>
          <Link href="/" className="cp-btn-primary mt-6">Explore snacks</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 md:pb-0">
      <MobileHeader variant="back" title="My cart" subtitle={`${bill.itemCount} items`} showCart={false} />

      <div className="cp-container pt-2 md:pt-8">
        <h1 className="mb-6 hidden font-display text-3xl font-extrabold text-chatpat-ink md:block">My cart</h1>

        <div className="grid gap-6 md:grid-cols-[1fr_360px] md:items-start">
          {/* Items */}
          <div className="space-y-3">
            {items.map((i) => (
              <div key={`${i.productId}__${i.packId}`} className="cp-card flex gap-3 p-3">
                {i.imageUrl ? (
                  <Image src={i.imageUrl} alt={i.name} width={80} height={80} className="h-20 w-20 rounded-chatpat-md object-cover" />
                ) : (
                  <div className="h-20 w-20 rounded-chatpat-md bg-chatpat-surfacealt" />
                )}
                <div className="flex-1">
                  <p className="text-xs font-semibold uppercase text-chatpat-info">{i.brand}</p>
                  <p className="font-semibold text-chatpat-ink">{i.name}</p>
                  <p className="text-xs text-chatpat-muted">{i.packLabel}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-chatpat-ink">{formatRupees(i.price * i.quantity)}</span>
                    <QuantityStepper value={i.quantity} size="sm" tone="light" max={i.maxStock} onChange={(n) => update(i.productId, i.packId, n)} />
                  </div>
                </div>
                <button onClick={() => remove(i.productId, i.packId)} aria-label="Remove" className="self-start p-1 text-chatpat-faint hover:text-chatpat-danger">
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Bill */}
          <div className="cp-card p-5 md:sticky md:top-24">
            <h2 className="mb-3 font-display text-xl font-bold text-chatpat-ink">Bill details</h2>
            <Row label="Item total (MRP)" value={formatRupees(bill.itemTotalMrp)} />
            <Row label="Wholesale discount" value={`− ${formatRupees(bill.wholesaleDiscount)}`} good />
            <Row label="Delivery" value={bill.freeDelivery ? "FREE" : formatRupees(bill.delivery)} good={bill.freeDelivery} />
            <Row label="GST (5%)" value={formatRupees(bill.gst)} />
            <div className="my-2 h-px bg-chatpat-border" />
            <Row label="Estimated total" value={formatRupees(bill.total)} bold />
            <p className="mt-3 text-xs text-chatpat-faint">Prices are indicative — the wholesale desk confirms the final rate on WhatsApp.</p>
            <Link href="/order" className="cp-btn-whatsapp mt-4 hidden w-full md:inline-flex">Place order on WhatsApp</Link>
          </div>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-chatpat-border bg-white px-4 py-3 shadow-chatpat md:hidden">
        <div>
          <p className="text-xs text-chatpat-muted">Total</p>
          <p className="font-display text-xl font-bold text-chatpat-ink">{formatRupees(bill.total)}</p>
        </div>
        <Link href="/order" className="cp-btn-whatsapp flex-1">Place order on WhatsApp</Link>
      </div>
    </div>
  );
}

function Row({ label, value, bold, good }: { label: string; value: string; bold?: boolean; good?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className={bold ? "font-display text-base font-bold text-chatpat-ink" : "text-sm text-chatpat-muted"}>{label}</span>
      <span className={`${bold ? "font-display text-lg font-bold text-chatpat-ink" : "text-sm font-medium text-chatpat-ink"} ${good ? "!text-chatpat-success" : ""}`}>{value}</span>
    </div>
  );
}
