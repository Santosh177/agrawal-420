"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { productsInCategory } from "@/website/chatpat/catalog";
import { categoryMeta } from "@/website/chatpat/categories";
import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { BottomNav } from "@/website/components/chatpat/BottomNav";
import { ProductCard } from "@/website/components/chatpat/ProductCard";

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;
  const meta = categoryMeta(slug);
  const items = useMemo(() => productsInCategory(slug), [slug]);
  const subs = useMemo(() => ["All", ...Array.from(new Set(items.map((p) => p.subcategory))).sort()], [items]);
  const [sub, setSub] = useState("All");
  const shown = sub === "All" ? items : items.filter((p) => p.subcategory === sub);

  return (
    <div className="pb-24 md:pb-0">
      <MobileHeader variant="back" title={meta.label} />

      <div className="cp-container pt-2 md:pt-8">
        {/* Banner */}
        <div className="flex items-center gap-4 rounded-chatpat-lg p-6 md:p-8" style={{ backgroundColor: meta.tint }}>
          <span className="text-5xl">{meta.emoji}</span>
          <div>
            <h1 className="font-display text-3xl font-extrabold" style={{ color: meta.ink }}>
              {meta.label}
            </h1>
            <p className="mt-1 text-sm text-chatpat-muted">{meta.blurb}</p>
          </div>
        </div>

        {/* Subcategory chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {subs.map((s) => (
            <button
              key={s}
              onClick={() => setSub(s)}
              className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
                s === sub ? "border-chatpat-brand bg-chatpat-brand text-white" : "border-chatpat-border bg-white text-chatpat-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mb-4 mt-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-chatpat-ink">Popular in {meta.label}</h2>
          <Link href={`/listing/${slug}`} className="inline-flex items-center gap-0.5 text-sm font-semibold text-chatpat-info">
            View all <ChevronRight size={16} />
          </Link>
        </div>

        {shown.length === 0 ? (
          <p className="py-16 text-center text-chatpat-muted">Nothing here yet — check back soon.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5 lg:grid-cols-5">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
