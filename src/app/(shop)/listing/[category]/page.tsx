"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowUpDown, SlidersHorizontal } from "lucide-react";
import { CATALOG, productsInCategory } from "@/website/chatpat/catalog";
import { categoryMeta } from "@/website/chatpat/categories";
import { activeFilterCount, applyFilters, EMPTY_FILTERS, type Filters, type SortKey } from "@/website/chatpat/filters";
import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { BottomNav } from "@/website/components/chatpat/BottomNav";
import { ProductCard } from "@/website/components/chatpat/ProductCard";
import { SortSheet, FilterSheet } from "@/website/components/chatpat/SortFilterSheets";

export default function ListingPage() {
  const params = useParams<{ category: string }>();
  const category = params.category;
  const meta = categoryMeta(category);
  const base = useMemo(() => (category ? productsInCategory(category) : CATALOG), [category]);
  const brands = useMemo(() => Array.from(new Set(base.map((p) => p.brand))).sort(), [base]);

  const [sort, setSort] = useState<SortKey>("popularity");
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const list = useMemo(() => applyFilters(base, sort, filters), [base, sort, filters]);
  const fCount = activeFilterCount(filters);

  return (
    <div className="pb-24 md:pb-0">
      <MobileHeader variant="back" title={meta.label} subtitle={`${list.length} products`} />

      <div className="cp-container pt-2 md:pt-8">
        <div className="hidden items-baseline justify-between md:flex">
          <h1 className="font-display text-3xl font-extrabold text-chatpat-ink">{meta.label}</h1>
          <span className="text-sm text-chatpat-muted">{list.length} products</span>
        </div>

        {/* Toolbar */}
        <div className="mt-4 flex overflow-hidden rounded-full border border-chatpat-border bg-white md:mt-6 md:max-w-md">
          <button onClick={() => setSortOpen(true)} className="flex flex-1 items-center justify-center gap-2 py-3 font-semibold text-chatpat-ink">
            <ArrowUpDown size={18} /> Sort
          </button>
          <span className="my-2 w-px bg-chatpat-border" />
          <button onClick={() => setFilterOpen(true)} className="relative flex flex-1 items-center justify-center gap-2 py-3 font-semibold text-chatpat-ink">
            <SlidersHorizontal size={18} /> Filter{fCount > 0 ? ` · ${fCount}` : ""}
            {fCount > 0 && <span className="ml-1 h-1.5 w-1.5 rounded-full bg-chatpat-info" />}
          </button>
        </div>

        {list.length === 0 ? (
          <p className="py-16 text-center text-chatpat-muted">No products match your filters.</p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5 lg:grid-cols-5">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>

      {sortOpen && <SortSheet value={sort} onClose={() => setSortOpen(false)} onSelect={setSort} />}
      {filterOpen && <FilterSheet value={filters} brands={brands} onClose={() => setFilterOpen(false)} onApply={setFilters} />}

      <BottomNav />
    </div>
  );
}
