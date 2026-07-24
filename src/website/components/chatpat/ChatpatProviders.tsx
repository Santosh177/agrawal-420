"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Check, Info, ShoppingCart, X } from "lucide-react";
import type { CatalogProduct, Pack } from "@/website/chatpat/model";
import { useCartStore } from "@/website/chatpat/cart";
import { formatRupees } from "@/website/chatpat/whatsapp";
import { QuantityStepper } from "@/website/components/chatpat/primitives";

// ── Toast ──
type ToastKind = "success" | "info" | "error";
const ToastCtx = createContext<(msg: string, kind?: ToastKind) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

// ── Pack picker ──
const PackCtx = createContext<(p: CatalogProduct) => void>(() => {});
export const usePackPicker = () => useContext(PackCtx);

export function ChatpatProviders({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = useState<{ msg: string; kind: ToastKind } | null>(null);
  const [picker, setPicker] = useState<CatalogProduct | null>(null);
  const setHydrated = useCartStore((s) => s.setHydrated);

  useEffect(() => {
    // ensure the persisted store is flagged hydrated on the client
    setHydrated();
  }, [setHydrated]);

  const show = useCallback((msg: string, kind: ToastKind = "success") => {
    setToast({ msg, kind });
    window.clearTimeout((show as unknown as { _t?: number })._t);
    (show as unknown as { _t?: number })._t = window.setTimeout(() => setToast(null), 2400);
  }, []);

  return (
    <ToastCtx.Provider value={show}>
      <PackCtx.Provider value={setPicker}>
        {children}
        {toast && <Toast msg={toast.msg} kind={toast.kind} />}
        {picker && <PackPickerSheet product={picker} onClose={() => setPicker(null)} />}
      </PackCtx.Provider>
    </ToastCtx.Provider>
  );
}

function Toast({ msg, kind }: { msg: string; kind: ToastKind }) {
  const Icon = kind === "error" ? Info : kind === "info" ? Info : Check;
  const color = kind === "error" ? "text-chatpat-danger" : kind === "info" ? "text-chatpat-yellow" : "text-chatpat-whatsapp";
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4 md:bottom-8">
      <div className="flex items-center gap-2 rounded-full bg-chatpat-ink px-5 py-3 text-sm font-medium text-white shadow-chatpat">
        <Icon size={18} className={color} />
        {msg}
      </div>
    </div>
  );
}

function PackPickerSheet({ product, onClose }: { product: CatalogProduct; onClose: () => void }) {
  const addItem = useCartStore((s) => s.addItem);
  const show = useToast();
  const [packId, setPackId] = useState(product.defaultPackId);
  const [qty, setQty] = useState(1);
  const pack: Pack = product.packs.find((p) => p.id === packId) ?? product.packs[0];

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
    show("Added to cart");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center" role="dialog" aria-modal>
      <div className="absolute inset-0 bg-chatpat-ink/55" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-t-chatpat-xl bg-white p-5 shadow-chatpat md:rounded-chatpat-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-chatpat-ink">Choose pack size</h3>
          <button onClick={onClose} aria-label="Close" className="text-chatpat-muted hover:text-chatpat-ink">
            <X size={22} />
          </button>
        </div>

        <div className="mb-4 flex items-center gap-3">
          {product.images[0] && (
            <Image src={product.images[0]} alt={product.name} width={56} height={56} className="h-14 w-14 rounded-chatpat-md object-cover" />
          )}
          <div>
            <p className="text-xs font-semibold uppercase text-chatpat-info">{product.brand}</p>
            <p className="font-semibold text-chatpat-ink">{product.name}</p>
          </div>
        </div>

        <div className="max-h-72 space-y-2 overflow-y-auto">
          {product.packs.map((p) => {
            const on = p.id === pack.id;
            return (
              <button
                key={p.id}
                onClick={() => setPackId(p.id)}
                className={`flex w-full items-center gap-3 rounded-chatpat-md border-2 p-3 text-left transition ${
                  on ? "border-chatpat-brand bg-chatpat-yellowsoft" : "border-chatpat-border bg-white"
                }`}
              >
                <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${on ? "border-chatpat-brand" : "border-chatpat-borderstrong"}`}>
                  {on && <span className="h-2.5 w-2.5 rounded-full bg-chatpat-brand" />}
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-chatpat-ink">{p.label}</span>
                  <span className="block text-xs text-chatpat-muted">{p.perPieceLabel}</span>
                </span>
                <span className="text-right">
                  <span className="block font-bold text-chatpat-ink">{formatRupees(p.price)}</span>
                  {p.mrp > p.price && <span className="block text-xs text-chatpat-faint line-through">{formatRupees(p.mrp)}</span>}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-semibold text-chatpat-ink">Quantity</span>
          <QuantityStepper value={qty} onChange={setQty} max={product.stock} />
        </div>

        <div className="mt-4 flex items-center gap-3 border-t border-chatpat-border pt-4">
          <div>
            <p className="text-xs text-chatpat-muted">Total</p>
            <p className="font-display text-xl font-bold text-chatpat-ink">{formatRupees(pack.price * qty)}</p>
          </div>
          <button onClick={add} className="cp-btn-primary flex-1">
            <ShoppingCart size={18} /> Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
