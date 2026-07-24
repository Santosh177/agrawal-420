"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid3x3, Home, Receipt, Search, User } from "lucide-react";

const TABS = [
  { key: "home", label: "Home", href: "/", icon: Home },
  { key: "categories", label: "Categories", href: "/#categories", icon: Grid3x3 },
  { key: "search", label: "Search", href: "/search", icon: Search },
  { key: "orders", label: "Orders", href: "/orders", icon: Receipt },
  { key: "account", label: "Account", href: "/account", icon: User },
];

/** Bottom navigation — mobile only (mweb mirrors the app). */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-chatpat-border bg-chatpat-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      {TABS.map((t) => {
        const active =
          (t.href === "/" && pathname === "/") ||
          (t.href === "/search" && pathname.startsWith("/search"));
        const Icon = t.icon;
        return (
          <Link key={t.key} href={t.href} className="flex flex-1 flex-col items-center gap-0.5 py-2">
            <Icon size={22} className={active ? "text-chatpat-brand" : "text-chatpat-faint"} />
            <span className={`text-[10px] font-medium ${active ? "text-chatpat-brand" : "text-chatpat-faint"}`}>
              {t.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
