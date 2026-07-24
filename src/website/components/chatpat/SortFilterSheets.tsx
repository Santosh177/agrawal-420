"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import {
  DISCOUNT_OPTIONS,
  EMPTY_FILTERS,
  RATING_OPTIONS,
  SORT_OPTIONS,
  type Filters,
  type SortKey,
} from "@/website/chatpat/filters";

function Sheet({ title, onClose, children, footer }: { title: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[55] flex items-end justify-center md:items-center" role="dialog" aria-modal>
      <div className="absolute inset-0 bg-chatpat-ink/55" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-t-chatpat-xl bg-white p-5 shadow-chatpat md:rounded-chatpat-xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-chatpat-ink">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="text-chatpat-muted hover:text-chatpat-ink">
            <X size={22} />
          </button>
        </div>
        {children}
        {footer && <div className="mt-5 flex gap-3 border-t border-chatpat-border pt-4">{footer}</div>}
      </div>
    </div>
  );
}

export function SortSheet({ value, onClose, onSelect }: { value: SortKey; onClose: () => void; onSelect: (k: SortKey) => void }) {
  return (
    <Sheet title="Sort by" onClose={onClose}>
      <div className="space-y-1">
        {SORT_OPTIONS.map((o) => {
          const on = o.key === value;
          return (
            <button
              key={o.key}
              onClick={() => { onSelect(o.key); onClose(); }}
              className="flex w-full items-center gap-3 py-3 text-left"
            >
              <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${on ? "border-chatpat-brand" : "border-chatpat-borderstrong"}`}>
                {on && <span className="h-2.5 w-2.5 rounded-full bg-chatpat-brand" />}
              </span>
              <span className={`flex-1 ${on ? "font-semibold text-chatpat-ink" : "text-chatpat-ink/80"}`}>{o.label}</span>
              {on && <Check size={18} className="text-chatpat-brand" />}
            </button>
          );
        })}
      </div>
    </Sheet>
  );
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3.5 py-2 text-sm font-medium transition ${
        active ? "border-chatpat-brand bg-chatpat-brand text-white" : "border-chatpat-border bg-white text-chatpat-ink"
      }`}
    >
      {label}
    </button>
  );
}

export function FilterSheet({ value, brands, onClose, onApply }: { value: Filters; brands: string[]; onClose: () => void; onApply: (f: Filters) => void }) {
  const [draft, setDraft] = useState<Filters>(value);
  useEffect(() => setDraft(value), [value]);

  const toggleBrand = (b: string) =>
    setDraft((d) => ({ ...d, brands: d.brands.includes(b) ? d.brands.filter((x) => x !== b) : [...d.brands, b] }));

  return (
    <Sheet
      title="Filters"
      onClose={onClose}
      footer={
        <>
          <button className="cp-btn-outline flex-1" onClick={() => setDraft(EMPTY_FILTERS)}>Clear all</button>
          <button className="cp-btn-primary flex-[1.4]" onClick={() => { onApply(draft); onClose(); }}>Apply filters</button>
        </>
      }
    >
      <div className="max-h-[420px] space-y-6 overflow-y-auto">
        {brands.length > 0 && (
          <Group title="Brand">
            {brands.map((b) => <Chip key={b} label={b} active={draft.brands.includes(b)} onClick={() => toggleBrand(b)} />)}
          </Group>
        )}
        <Group title="Rating">
          {RATING_OPTIONS.map((r) => (
            <Chip key={r} label={`${r}★ & up`} active={draft.minRating === r} onClick={() => setDraft((d) => ({ ...d, minRating: d.minRating === r ? 0 : r }))} />
          ))}
        </Group>
        <Group title="Discount">
          {DISCOUNT_OPTIONS.map((d) => (
            <Chip key={d} label={`${d}%+ off`} active={draft.minDiscount === d} onClick={() => setDraft((s) => ({ ...s, minDiscount: s.minDiscount === d ? 0 : d }))} />
          ))}
        </Group>
        <Group title="Availability">
          <Chip label="In stock only" active={draft.inStockOnly} onClick={() => setDraft((d) => ({ ...d, inStockOnly: !d.inStockOnly }))} />
        </Group>
      </div>
    </Sheet>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-3 font-semibold text-chatpat-ink">{title}</h4>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
