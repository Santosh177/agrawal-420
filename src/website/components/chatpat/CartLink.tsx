"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartCount } from "@/website/components/chatpat/primitives";

export function CartLink({ className = "" }: { className?: string }) {
  const count = useCartCount();
  return (
    <Link
      href="/cart"
      aria-label="Cart"
      className={`relative flex h-10 w-10 items-center justify-center rounded-full bg-chatpat-surface text-chatpat-ink shadow-chatpat-sm ${className}`}
    >
      <ShoppingCart size={20} />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-chatpat-brand bg-chatpat-yellow px-1 text-[10px] font-bold text-chatpat-ink">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
