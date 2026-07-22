"use client";

/** Uploads a product image to our API, which streams it into R2 and returns the public URL. */
export async function uploadProductImage(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("/api/upload", { method: "POST", body: formData });
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as {
      error?: { message?: string };
    };
    throw new Error(err?.error?.message ?? "Image upload failed");
  }

  const { data } = (await res.json()) as { data: { url: string } };
  return data.url;
}
