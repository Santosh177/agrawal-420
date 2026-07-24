import Link from "next/link";

const COLS = [
  { title: "Company", links: ["About us", "How to order", "Become a seller", "Careers"] },
  { title: "Help", links: ["Contact", "WhatsApp support", "Shipping & delivery", "Returns"] },
  { title: "Categories", links: ["Namkeen", "Biscuits", "Papad", "Chips", "Toffee", "Rusk"] },
];

/** Desktop footer (hidden on mobile, which uses the bottom nav). */
export function Footer() {
  return (
    <footer id="contact" className="mt-16 hidden border-t border-chatpat-border bg-chatpat-cream md:block">
      <div className="cp-container grid grid-cols-4 gap-8 py-12">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-chatpat-md bg-chatpat-brand text-xl">🍪</span>
            <span className="font-display text-2xl font-extrabold text-chatpat-ink">Chatpat</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-chatpat-muted">
            B2B wholesale snacks for Indian retailers — namkeen, biscuits, papad, chips & more, ordered on WhatsApp.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h3 className="font-display text-lg font-bold text-chatpat-ink">{c.title}</h3>
            <ul className="mt-3 space-y-2">
              {c.links.map((l) => (
                <li key={l}>
                  <span className="text-sm text-chatpat-muted hover:text-chatpat-ink">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-chatpat-border">
        <div className="cp-container flex items-center justify-between py-4 text-xs text-chatpat-muted">
          <span>© {2026} Chatpat Foods, Jaipur. All prices indicative.</span>
          <span>Made for wholesale · Confirmed on WhatsApp</span>
        </div>
      </div>
    </footer>
  );
}
