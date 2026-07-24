import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { BottomNav } from "@/website/components/chatpat/BottomNav";

export default function AccountPage() {
  return (
    <div className="pb-24 md:pb-0">
      <MobileHeader variant="back" title="Account" />
      <div className="cp-container flex min-h-[50vh] flex-col items-center justify-center text-center">
        <span className="text-5xl">👤</span>
        <h1 className="mt-4 font-display text-2xl font-bold text-chatpat-ink">Account coming soon</h1>
        <p className="mt-1 text-chatpat-muted">Sign in to manage your shop profile and delivery details.</p>
      </div>
      <BottomNav />
    </div>
  );
}
