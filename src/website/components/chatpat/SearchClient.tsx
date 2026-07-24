"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, Search, TrendingUp, X } from "lucide-react";
import { searchProducts } from "@/website/chatpat/catalog";
import { ProductCard } from "@/website/components/chatpat/ProductCard";
import { BottomNav } from "@/website/components/chatpat/BottomNav";

const SUGGESTIONS = ["Namkeen", "Bhujia", "Biscuits", "Papad", "Chips", "Sev"];

export function SearchClient() {
  const router = useRouter();
  const initial = useSearchParams().get("q") ?? "";
  const [q, setQ] = useState(initial);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => searchProducts(q), [q]);

  return (
    <div className="pb-24 md:pb-8">
      {/* Search header */}
      <div className="cp-container flex items-center gap-2 pt-3 md:pt-8">
        <button onClick={() => router.back()} aria-label="Back" className="flex h-10 w-10 items-center justify-center rounded-full bg-chatpat-surface md:hidden">
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-1 items-center gap-2 rounded-full border border-chatpat-border bg-white px-4 py-2.5">
          <Search size={18} className="text-chatpat-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search namkeen, biscuits, papad…"
            className="w-full bg-transparent text-sm text-chatpat-ink outline-none placeholder:text-chatpat-faint"
          />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear">
              <X size={18} className="text-chatpat-faint" />
            </button>
          )}
        </div>
      </div>

      <div className="cp-container mt-6">
        {q.trim() === "" ? (
          <>
            <h2 className="mb-3 font-display text-xl font-bold text-chatpat-ink">Popular searches</h2>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => setQ(s)} className="inline-flex items-center gap-1.5 rounded-full border border-chatpat-border bg-white px-3.5 py-2 text-sm font-medium text-chatpat-ink">
                  <TrendingUp size={14} className="text-chatpat-info" /> {s}
                </button>
              ))}
            </div>
          </>
        ) : results.length === 0 ? (
          <p className="py-16 text-center text-chatpat-muted">No snacks match “{q.trim()}”.</p>
        ) : (
          <>
            <p className="mb-4 text-sm text-chatpat-muted">
              {results.length} result{results.length === 1 ? "" : "s"} for “{q.trim()}”
            </p>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5 lg:grid-cols-5">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
