"use client";

import { Minus, Plus, Star } from "lucide-react";
import { useCartStore } from "@/website/chatpat/cart";

/** Hydration-safe cart count (avoids SSR/client mismatch from persisted store). */
export function useCartCount(): number {
  const hydrated = useCartStore((s) => s.hydrated);
  const count = useCartStore((s) => s.totalCount());
  return hydrated ? count : 0;
}

export function Stars({
  rating,
  reviews,
  compact,
}: {
  rating: number;
  reviews?: number;
  compact?: boolean;
}) {
  if (compact) {
    return (
      <span className="inline-flex items-center gap-1 rounded-md bg-chatpat-successbg px-1.5 py-0.5 text-xs font-semibold text-chatpat-success">
        <Star size={11} className="fill-chatpat-success" /> {rating.toFixed(1)}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={15}
          className={rating >= i + 0.5 ? "fill-chatpat-star text-chatpat-star" : "text-chatpat-borderstrong"}
        />
      ))}
      {reviews !== undefined && (
        <span className="ml-1 text-sm font-medium text-chatpat-muted">
          {rating.toFixed(1)} · {reviews} reviews
        </span>
      )}
    </span>
  );
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = Infinity,
  size = "md",
  tone = "brand",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  tone?: "brand" | "light";
}) {
  const dark = tone === "brand";
  const dim = size === "sm" ? "h-7 w-7" : "h-9 w-9";
  const wrap = dark ? "bg-chatpat-brand text-white" : "bg-chatpat-yellowsoft text-chatpat-ink";
  return (
    <div className={`inline-flex items-center rounded-full p-1 ${wrap}`}>
      <button
        type="button"
        aria-label="Decrease"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={`flex ${dim} items-center justify-center rounded-full disabled:opacity-30`}
      >
        <Minus size={size === "sm" ? 14 : 16} />
      </button>
      <span className={`min-w-[24px] text-center font-bold ${size === "sm" ? "text-sm" : "text-base"}`}>{value}</span>
      <button
        type="button"
        aria-label="Increase"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={`flex ${dim} items-center justify-center rounded-full disabled:opacity-30`}
      >
        <Plus size={size === "sm" ? 14 : 16} />
      </button>
    </div>
  );
}

export function Badge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${className}`}>
      {children}
    </span>
  );
}
