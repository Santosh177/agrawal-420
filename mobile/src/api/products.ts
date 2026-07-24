import { apiFetch } from "@/api/client";
import type { ProductDTO } from "@/types/products";

/** Public catalog: active products only. */
export async function listProducts(): Promise<ProductDTO[]> {
  const data = await apiFetch<{ products: ProductDTO[] }>("/api/products");
  return data.products;
}

export async function getProduct(id: string): Promise<ProductDTO> {
  const data = await apiFetch<{ product: ProductDTO }>(`/api/products/${id}`);
  return data.product;
}
