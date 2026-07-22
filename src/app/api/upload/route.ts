import { getCloudflareContext } from "@opennextjs/cloudflare";
import { handleRoute, created, HttpError } from "@/shared/lib/api-response";
import { requireAdmin } from "@/shared/lib/auth";
import { env } from "@/shared/lib/env";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

/** Admin product-image upload: streams the file straight into R2 via the Worker binding. */
export async function POST(request: Request) {
  return handleRoute(async () => {
    await requireAdmin();

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      throw new HttpError("No file provided", 400);
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      throw new HttpError("Unsupported image type", 400);
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new HttpError("Image must be 5MB or smaller", 400);
    }

    const extension = file.type.split("/")[1] ?? "jpg";
    const key = `products/${crypto.randomUUID()}.${extension}`;

    const { env: cfEnv } = await getCloudflareContext({ async: true });
    await cfEnv.PRODUCT_IMAGES.put(key, await file.arrayBuffer(), {
      httpMetadata: { contentType: file.type },
    });

    return created({ url: `${env.r2PublicUrl}/${key}` });
  });
}
