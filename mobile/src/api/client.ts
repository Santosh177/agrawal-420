import { API_BASE_URL } from "@/lib/config";

interface ApiSuccess<T> {
  success: true;
  data: T;
}
interface ApiError {
  success: false;
  error: { message: string; details?: unknown };
}

/**
 * Calls a gsnack.shop /api/* endpoint and unwraps the { success, data }
 * envelope, throwing the server's error message on failure.
 */
export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
    });
  } catch {
    throw new Error("Network error. Check your connection and try again.");
  }

  const json = (await res.json().catch(() => null)) as
    | ApiSuccess<T>
    | ApiError
    | null;

  if (!json) {
    throw new Error(`Unexpected response (HTTP ${res.status}).`);
  }
  if (!res.ok || !json.success) {
    throw new Error(
      (json as ApiError)?.error?.message ?? `Request failed (HTTP ${res.status}).`
    );
  }
  return json.data;
}
