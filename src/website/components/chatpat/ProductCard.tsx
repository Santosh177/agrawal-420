"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, Plus } from "lucide-react";
import type { CatalogProduct } from "@/website/chatpat/model";
import { useCartStore } from "@/website/chatpat/cart";
import { formatRupees } from "@/website/chatpat/whatsapp";
import { Badge, QuantityStepper, Stars } from "@/website/components/chatpat/primitives";
import { usePackPicker } from "@/website/components/chatpat/ChatpatProviders";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const openPicker = usePackPicker();
  const qty = useCartStore((s) => s.quantityOf(product.id, product.defaultPackId));
  const update = useCartStore((s) => s.updateQuantity);

  return (
    <div className="cp-card flex flex-col">
      <Link href={`/product/${product.id}`} className="relative block">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            width={300}
            height={200}
            className="h-40 w-full object-cover"
          />
        ) : (
          <div className="h-40 w-full bg-chatpat-surfacealt" />
        )}
        {product.discountPct > 0 && (
          <span className="absolute left-2 top-2">
            <Badge className="bg-chatpat-info text-white">{product.discountPct}% OFF</Badge>
          </span>
        )}
        {!product.inStock && (
          <span className="absolute inset-0 flex items-center justify-center bg-chatpat-bg/70">
            <Badge className="bg-chatpat-ink text-white">Out of stock</Badge>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-chatpat-info">{product.brand}</p>
        <Link href={`/product/${product.id}`} className="mt-0.5 line-clamp-2 min-h-[38px] font-semibold text-chatpat-ink">
          {product.name}
        </Link>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-xs text-chatpat-muted">{product.packs[0]?.label}</span>
          <Stars rating={product.rating} compact />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-bold text-chatpat-ink">{formatRupees(product.price)}</span>
            {product.mrp > product.price && (
              <span className="text-xs text-chatpat-faint line-through">{formatRupees(product.mrp)}</span>
            )}
          </div>

          {!product.inStock ? (
            <Bell size={20} className="text-chatpat-faint" />
          ) : qty > 0 ? (
            <QuantityStepper
              value={qty}
              size="sm"
              max={product.stock}
              onChange={(n) => update(product.id, product.defaultPackId, n)}
            />
          ) : (
            <button
              type="button"
              aria-label="Add to cart"
              onClick={() => openPicker(product)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-chatpat-yellow text-chatpat-ink transition hover:brightness-95"
            >
              <Plus size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
