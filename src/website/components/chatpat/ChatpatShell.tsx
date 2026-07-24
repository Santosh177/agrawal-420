import { ChatpatProviders } from "@/website/components/chatpat/ChatpatProviders";
import { Navbar } from "@/website/components/chatpat/Navbar";
import { Footer } from "@/website/components/chatpat/Footer";

/**
 * Storefront shell. Desktop gets the top Navbar + Footer; mobile pages render
 * their own MobileHeader / BottomNav (mweb mirrors the app). Global toast and
 * pack-picker live in ChatpatProviders.
 */
export function ChatpatShell({ children }: { children: React.ReactNode }) {
  return (
    <ChatpatProviders>
      <div className="flex min-h-screen flex-col bg-chatpat-bg text-chatpat-ink">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </ChatpatProviders>
  );
}
