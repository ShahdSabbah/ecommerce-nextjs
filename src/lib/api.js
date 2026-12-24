import { cookies } from "next/headers";

export const LARAVEL_API_URL =
  process.env.LARAVEL_API_URL || "http://127.0.0.1:8000/api";

export const LARAVEL_BASE_URL =
  process.env.NEXT_PUBLIC_LARAVEL_URL || "http://127.0.0.1:8000";

export function getImageUrl(path) {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  if (cleanPath.startsWith("storage/")) {
    return `${LARAVEL_BASE_URL}/${cleanPath}`;
  }
  return `${LARAVEL_BASE_URL}/storage/${cleanPath}`;
}

export async function getAuthToken() {
  const cookieStore = await cookies();
  return cookieStore.get("auth_token")?.value || null;
}

export async function apiFetch(endpoint, options = {}) {
  const { withAuth = false, headers = {}, ...rest } = options;

  const requestHeaders = {
    Accept: "application/json",
    "Accept-Language": "ar",
    ...headers,
  };

  if (!(rest.body instanceof FormData) && !requestHeaders["Content-Type"]) {
    requestHeaders["Content-Type"] = "application/json";
  }

  if (withAuth) {
    const token = await getAuthToken();
    if (token) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const url = `${LARAVEL_API_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  const res = await fetch(url, {
    ...rest,
    headers: requestHeaders,
  });

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    return {
      ok: false,
      status: res.status,
      message: data?.message || "حدث خطأ في الاتصال بالخادم",
      errors: data?.errors || null,
      data: data || null,
    };
  }

  return {
    ok: true,
    status: res.status,
    data,
  };
}
