"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowRight, Bike, ChevronDown, Heart, Share2, ShoppingCart } from "lucide-react";
import { CATALOG, getProduct } from "@/website/chatpat/catalog";
import type { Pack } from "@/website/chatpat/model";
import { useCartStore } from "@/website/chatpat/cart";
import { formatRupees } from "@/website/chatpat/whatsapp";
import { MobileHeader } from "@/website/components/chatpat/MobileHeader";
import { ProductRail } from "@/website/components/chatpat/ProductRail";
import { QuantityStepper, Stars } from "@/website/components/chatpat/primitives";
import { useToast } from "@/website/components/chatpat/ChatpatProviders";

const SECTIONS = [
  { key: "description", title: "Description" },
  { key: "ingredients", title: "Ingredients", body: "Gram flour, edible vegetable oil, spices & condiments, iodised salt." },
  { key: "nutrition", title: "Nutrition (per 100g)", body: "Energy 520 kcal · Protein 12g · Carbohydrate 48g · Fat 30g." },
  { key: "storage", title: "Storage", body: "Store in a cool, dry place away from direct sunlight." },
  { key: "mfg", title: "Manufacturer & shelf life", body: "Packed by Chatpat Foods, Jaipur · Best before 4 months from manufacture." },
];

export default function ProductPage() {
  const params = useParams<{ id: string }>();
  const toast = useToast();
  const product = getProduct(params.id);

  const addItem = useCartStore((s) => s.addItem);
  const quantityOf = useCartStore((s) => s.quantityOf);

  const [packId, setPackId] = useState(product?.defaultPackId ?? "");
  const [qty, setQty] = useState(1);
  const [wish, setWish] = useState(false);
  const [open, setOpen] = useState<string | null>("description");

  const related = useMemo(
    () => (product ? CATALOG.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 10) : []),
    [product]
  );

  if (!product) {
    return (
      <div className="cp-container py-24 text-center">
        <p className="text-chatpat-muted">Product not found.</p>
        <Link href="/" className="cp-btn-primary mt-4 inline-flex">Back home</Link>
      </div>
    );
  }

  const pack: Pack = product.packs.find((p) => p.id === packId) ?? product.packs[0];
  const inCart = quantityOf(product.id, pack.id) > 0;

  const add = () => {
    addItem({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      slug: product.slug,
      imageUrl: product.images[0] ?? "",
      packId: pack.id,
      packLabel: pack.label,
      price: pack.price,
      mrp: pack.mrp,
      quantity: qty,
      maxStock: product.stock,
    });
    toast("Added to cart");
  };

  return (
    <div className="pb-28 md:pb-0">
      <MobileHeader
        variant="back"
        title={product.brand}
        right={
          <>
            <button onClick={() => setWish((w) => !w)} aria-label="Wishlist" className="flex h-10 w-10 items-center justify-center rounded-full bg-chatpat-surface">
              <Heart size={20} className={wish ? "fill-chatpat-danger text-chatpat-danger" : "text-chatpat-ink"} />
            </button>
          </>
        }
      />

      <div className="cp-container pt-2 md:pt-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Gallery */}
          <div className="cp-card flex items-center justify-center p-4 md:sticky md:top-24 md:self-start">
            {product.images[0] ? (
              <Image src={product.images[0]} alt={product.name} width={560} height={560} className="aspect-square w-full max-w-md rounded-chatpat-lg object-cover" />
            ) : (
              <div className="aspect-square w-full max-w-md rounded-chatpat-lg bg-chatpat-surfacealt" />
            )}
          </div>

          {/* Details */}
          <div>
            <div className="hidden items-center justify-between md:flex">
              <p className="text-xs font-semibold uppercase tracking-wide text-chatpat-info">{product.brand}</p>
              <div className="flex gap-2">
                <button className="flex h-10 w-10 items-center justify-center rounded-full bg-chatpat-surface shadow-chatpat-sm"><Share2 size={18} /></button>
                <button onClick={() => setWish((w) => !w)} className="flex h-10 w-10 items-center justify-center rounded-full bg-chatpat-surface shadow-chatpat-sm">
                  <Heart size={18} className={wish ? "fill-chatpat-danger text-chatpat-danger" : ""} />
                </button>
              </div>
            </div>

            <p className="text-xs font-semibold uppercase tracking-wide text-chatpat-info md:hidden">{product.brand}</p>
            <h1 className="mt-1 font-display text-3xl font-extrabold text-chatpat-ink">{product.name}</h1>
            <div className="mt-2"><Stars rating={product.rating} reviews={product.reviews} /></div>

            {/* Price */}
            <div className="mt-5 flex items-center gap-3">
              <span className="font-display text-4xl font-extrabold text-chatpat-ink">{formatRupees(pack.price)}</span>
              {pack.mrp > pack.price && <span className="text-lg text-chatpat-faint line-through">{formatRupees(pack.mrp)}</span>}
              {pack.mrp > pack.price && (
                <span className="rounded-md bg-chatpat-successbg px-2 py-1 text-xs font-bold text-chatpat-success">
                  {Math.round((1 - pack.price / pack.mrp) * 100)}% OFF
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-chatpat-muted">Selected pack price · inclusive of GST</p>

            {/* Pack selector */}
            <h3 className="mt-6 font-display text-lg font-bold text-chatpat-ink">Choose pack size</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.packs.map((p) => {
                const on = p.id === pack.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setPackId(p.id)}
                    className={`min-w-[104px] rounded-chatpat-md border-2 px-4 py-3 text-left transition ${
                      on ? "border-chatpat-brand bg-chatpat-yellowsoft" : "border-chatpat-border bg-white"
                    }`}
                  >
                    <span className="block font-semibold text-chatpat-ink">{p.label}</span>
                    <span className="block text-xs text-chatpat-muted">{p.perPieceLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Qty + desktop add */}
            <div className="mt-6 flex items-center justify-between">
              <span className="font-display text-lg font-bold text-chatpat-ink">Quantity</span>
              <QuantityStepper value={qty} onChange={setQty} max={product.stock} />
            </div>

            <div className="mt-6 hidden md:block">
              {inCart ? (
                <Link href="/cart" className="cp-btn-primary w-full"><ArrowRight size={18} /> Go to cart</Link>
              ) : (
                <button onClick={add} disabled={!product.inStock} className="cp-btn-primary w-full"><ShoppingCart size={18} /> Add to cart · {formatRupees(pack.price * qty)}</button>
              )}
            </div>

            {/* Delivery */}
            <div className="mt-6 flex items-center gap-2 rounded-chatpat-md border border-chatpat-border bg-white p-3 text-sm text-chatpat-ink">
              <Bike size={20} className="text-chatpat-info" />
              Delivered by the Chatpat wholesale desk · confirmed on WhatsApp
            </div>

            {/* Accordions */}
            <div className="mt-6">
              {SECTIONS.map((s) => (
                <div key={s.key} className="border-b border-chatpat-border">
                  <button onClick={() => setOpen(open === s.key ? null : s.key)} className="flex w-full items-center justify-between py-4 text-left">
                    <span className="font-semibold text-chatpat-ink">{s.title}</span>
                    <ChevronDown size={18} className={`text-chatpat-muted transition ${open === s.key ? "rotate-180" : ""}`} />
                  </button>
                  {open === s.key && (
                    <p className="pb-4 text-sm leading-relaxed text-chatpat-muted">
                      {s.key === "description" ? product.description : s.body}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <ProductRail title="You may also like" products={related} seeAllHref={`/listing/${product.category}`} />
      </div>

      {/* Mobile sticky add */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-chatpat-border bg-white px-4 py-3 shadow-chatpat md:hidden">
        <div>
          <p className="font-display text-xl font-bold text-chatpat-ink">{formatRupees(pack.price * qty)}</p>
          <p className="text-xs text-chatpat-muted">{pack.label}</p>
        </div>
        {inCart ? (
          <Link href="/cart" className="cp-btn-primary flex-1"><ArrowRight size={18} /> Go to cart</Link>
        ) : (
          <button onClick={add} disabled={!product.inStock} className="cp-btn-primary flex-1"><ShoppingCart size={18} /> Add to cart</button>
        )}
      </div>
    </div>
  );
}
