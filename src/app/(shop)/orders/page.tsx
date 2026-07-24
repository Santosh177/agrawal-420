import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { BottomNav } from "@/website/components/chatpat/BottomNav";

export default function OrdersPage() {
  return (
    <div className="pb-24 md:pb-0">
      <MobileHeader variant="back" title="Orders" />
      <div className="cp-container flex min-h-[50vh] flex-col items-center justify-center text-center">
        <span className="text-5xl">🧾</span>
        <h1 className="mt-4 font-display text-2xl font-bold text-chatpat-ink">Order history coming soon</h1>
        <p className="mt-1 text-chatpat-muted">Your past wholesale orders will appear here.</p>
      </div>
      <BottomNav />
    </div>
  );
}
