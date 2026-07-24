"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { CatalogProduct } from "@/website/chatpat/model";
import { ProductCard } from "@/website/components/chatpat/ProductCard";

export function ProductRail({
  title,
  products,
  seeAllHref,
}: {
  title: string;
  products: CatalogProduct[];
  seeAllHref?: string;
}) {
  if (!products.length) return null;
  return (
    <section className="mt-10">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-chatpat-ink">{title}</h2>
        {seeAllHref && (
          <Link href={seeAllHref} className="inline-flex items-center gap-0.5 text-sm font-semibold text-chatpat-info">
            See all <ChevronRight size={16} />
          </Link>
        )}
      </div>
      {/* rail on mobile, grid on desktop */}
      <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-5">
        {products.map((p) => (
          <div key={p.id} className="w-44 shrink-0 snap-start md:w-auto">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
