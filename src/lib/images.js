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
