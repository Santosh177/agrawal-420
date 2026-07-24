import Link from "next/link";
import Image from "next/image";
import { Search } from "lucide-react";
import { CATALOG } from "@/website/chatpat/catalog";
import { CATEGORIES } from "@/website/chatpat/categories";
import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { BottomNav } from "@/website/components/chatpat/BottomNav";
import { ProductRail } from "@/website/components/chatpat/ProductRail";

const HERO_IMG =
  "https://pub-d9786c30b6bb4408b974dfd3ca6a9749.r2.dev/products/c3c2a7bd-0ebe-425c-8255-bdec54fb7cbf.png";

export default function HomePage() {
  const bestSellers = [...CATALOG].sort((a, b) => b.rating - a.rating).slice(0, 10);
  const deals = CATALOG.filter((p) => p.discountPct > 0)
    .sort((a, b) => b.discountPct - a.discountPct)
    .slice(0, 10);
  const namkeen = CATALOG.filter((p) => p.category === "namkeen").slice(0, 10);
  const present = new Set(CATALOG.map((p) => p.category));
  const cats = CATEGORIES.filter((c) => present.has(c.slug) || c.slug === "combos");

  return (
    <div className="pb-24 md:pb-0">
      <MobileHeader variant="brand" />

      {/* Mobile search bar */}
      <div className="px-4 md:hidden">
        <Link
          href="/search"
          className="flex items-center gap-2 rounded-full border border-chatpat-border bg-white px-4 py-3 text-sm text-chatpat-muted shadow-chatpat-sm"
        >
          <Search size={18} /> Search namkeen, biscuits, papad…
        </Link>
      </div>

      {/* Desktop hero */}
      <section className="cp-container hidden pt-8 md:block">
        <div className="grid grid-cols-2 items-center gap-8 rounded-chatpat-xl bg-chatpat-brand p-10 text-white">
          <div>
            <span className="inline-block rounded-full bg-chatpat-yellow px-3 py-1 text-xs font-bold uppercase tracking-wide text-chatpat-ink">
              B2B Wholesale Snacks
            </span>
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight">
              Stock your shelves with Chatpat
            </h1>
            <p className="mt-3 max-w-md text-white/80">
              Namkeen, biscuits, papad, chips &amp; more at wholesale rates. Build a cart and place your order on
              WhatsApp — the desk confirms stock &amp; final rate.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/listing/namkeen" className="cp-btn-primary">
                Start ordering
              </Link>
              <a href="#categories" className="cp-btn-outline !border-white/40 !text-white hover:!bg-white/10">
                Browse categories
              </a>
            </div>
          </div>
          <div className="relative">
            <Image
              src={HERO_IMG}
              alt="Chatpat wholesale snacks"
              width={520}
              height={420}
              className="mx-auto h-[320px] w-auto rounded-chatpat-lg object-contain"
            />
          </div>
        </div>
      </section>

      {/* Mobile promo banner */}
      <div className="mt-4 px-4 md:hidden">
        <div className="flex items-center gap-3 rounded-chatpat-lg bg-chatpat-brand p-5 text-white">
          <div className="flex-1">
            <p className="font-display text-2xl font-extrabold">Flat ₹100 off</p>
            <p className="text-sm text-white/85">on your first wholesale order</p>
          </div>
          <span className="text-4xl">🎉</span>
        </div>
      </div>

      <div className="cp-container">
        {/* Categories */}
        <section id="categories" className="mt-8 scroll-mt-24">
          <h2 className="mb-4 font-display text-2xl font-bold text-chatpat-ink">Shop by category</h2>
          <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-7 md:gap-4 md:overflow-visible md:px-0">
            {cats.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="flex w-[76px] shrink-0 flex-col items-center gap-2 md:w-auto"
              >
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-chatpat-lg text-3xl"
                  style={{ backgroundColor: c.tint }}
                >
                  {c.emoji}
                </span>
                <span className="text-center text-xs font-medium text-chatpat-ink">{c.label}</span>
              </Link>
            ))}
          </div>
        </section>

        <ProductRail title="Best sellers" products={bestSellers} seeAllHref="/listing/namkeen" />
        <ProductRail title="Deals of the day" products={deals} seeAllHref="/listing/namkeen" />
        <ProductRail title="Popular namkeen" products={namkeen} seeAllHref="/listing/namkeen" />

        {/* Desktop info strip */}
        <section id="about" className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            { icon: "🛒", t: "Wholesale packs", d: "12 × ₹5 / 12 × ₹10 cases plus 250g–1kg by category." },
            { icon: "💬", t: "Order on WhatsApp", d: "No online payment — the desk confirms stock & final rate." },
            { icon: "🚚", t: "Free delivery over ₹999", d: "Fast delivery across Jaipur for retailers." },
          ].map((f) => (
            <div key={f.t} className="cp-card p-6">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 font-display text-lg font-bold text-chatpat-ink">{f.t}</h3>
              <p className="mt-1 text-sm text-chatpat-muted">{f.d}</p>
            </div>
          ))}
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
