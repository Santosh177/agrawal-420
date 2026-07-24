"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { CartLink } from "@/website/components/chatpat/CartLink";

/**
 * Mobile top header (mweb mirrors the app):
 *  - "brand" = home (logo + name)
 *  - "back"  = inner pages (chevron + title)
 */
export function MobileHeader({
  variant = "brand",
  title,
  subtitle,
  showCart = true,
  right,
}: {
  variant?: "brand" | "back";
  title?: string;
  subtitle?: string;
  showCart?: boolean;
  right?: React.ReactNode;
}) {
  const router = useRouter();
  return (
    <div className="flex items-center justify-between gap-2 bg-chatpat-bg px-4 pb-3 pt-3 md:hidden">
      {variant === "brand" ? (
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-chatpat-md bg-chatpat-brand text-xl">🍪</span>
          <span className="font-display text-2xl font-extrabold text-chatpat-ink">Chatpat</span>
        </Link>
      ) : (
        <div className="flex flex-1 items-center gap-2">
          <button
            onClick={() => router.back()}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-chatpat-surface text-chatpat-ink"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="min-w-0">
            {title && <p className="truncate font-display text-xl font-bold text-chatpat-ink">{title}</p>}
            {subtitle && <p className="text-xs text-chatpat-muted">{subtitle}</p>}
          </div>
        </div>
      )}
      <div className="flex items-center gap-1">
        {right}
        {showCart && <CartLink />}
      </div>
    </div>
  );
}
