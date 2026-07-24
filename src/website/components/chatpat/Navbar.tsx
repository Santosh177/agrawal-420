"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { CartLink } from "@/website/components/chatpat/CartLink";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/listing/namkeen", label: "Shop" },
  { href: "/#categories", label: "Categories" },
  { href: "/#about", label: "About us" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const router = useRouter();
  const [q, setQ] = useState("");

  return (
    <header className="sticky top-0 z-40 hidden border-b border-chatpat-border bg-chatpat-bg/95 backdrop-blur md:block">
      <div className="cp-container flex h-[72px] items-center gap-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-chatpat-md bg-chatpat-brand text-xl">🍪</span>
          <span className="font-display text-2xl font-extrabold text-chatpat-ink">Chatpat</span>
        </Link>

        <nav className="flex items-center gap-1">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-chatpat-ink/80 hover:bg-chatpat-cream hover:text-chatpat-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            router.push(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : "/search");
          }}
          className="ml-auto flex max-w-sm flex-1 items-center gap-2 rounded-full border border-chatpat-border bg-white px-4 py-2"
        >
          <Search size={18} className="text-chatpat-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search namkeen, biscuits…"
            className="w-full bg-transparent text-sm text-chatpat-ink outline-none placeholder:text-chatpat-faint"
          />
        </form>

        <CartLink />
        <button className="cp-btn-dark !px-4 !py-2" type="button">
          Sign in
        </button>
      </div>
    </header>
  );
}
