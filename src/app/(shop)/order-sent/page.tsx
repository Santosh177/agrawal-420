import { Suspense } from "react";
import { OrderSentClient } from "@/website/components/chatpat/OrderSentClient";

export default function OrderSentPage() {
  return (
    <Suspense fallback={<div className="cp-container py-24 text-center text-chatpat-muted">Loading…</div>}>
      <OrderSentClient />
    </Suspense>
  );
}
