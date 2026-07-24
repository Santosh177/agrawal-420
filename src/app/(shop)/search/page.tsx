import { Suspense } from "react";
import { SearchClient } from "@/website/components/chatpat/SearchClient";

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="cp-container py-24 text-center text-chatpat-muted">Loading…</div>}>
      <SearchClient />
    </Suspense>
  );
}
