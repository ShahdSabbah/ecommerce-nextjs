import { cacheLife, cacheTag } from "next/cache";
import { LARAVEL_API_URL } from "@/lib/api";

function extractList(json) {
  if (Array.isArray(json)) return json;
  if (Array.isArray(json?.data)) return json.data;
  if (Array.isArray(json?.data?.data)) return json.data.data;
  return [];
}

export async function getProducts() {
  "use cache";
  cacheLife("minutes");
  cacheTag("products");

  try {
    const firstRes = await fetch(`${LARAVEL_API_URL}/products?page=1`, {
      headers: { Accept: "application/json", "Accept-Language": "ar" },
    });
    if (!firstRes.ok) return [];
    const firstJson = await firstRes.json();
    const allProducts = [...extractList(firstJson)];

    const lastPage =
      Number(firstJson?.meta?.last_page) ||
      Number(firstJson?.last_page) ||
      Number(firstJson?.data?.last_page) ||
      1;

    if (lastPage > 1) {
      const pagePromises = [];
      for (let page = 2; page <= Math.min(lastPage, 20); page++) {
        pagePromises.push(
          fetch(`${LARAVEL_API_URL}/products?page=${page}`, {
            headers: { Accept: "application/json", "Accept-Language": "ar" },
          })
            .then((r) => (r.ok ? r.json() : null))
            .then((json) => (json ? extractList(json) : []))
            .catch(() => [])
        );
      }
      const restPages = await Promise.all(pagePromises);
      for (const list of restPages) {
        allProducts.push(...list);
      }
    }

    return allProducts;
  } catch {
    return [];
  }
}

export async function getCategories() {
  "use cache";
  cacheLife("minutes");
  cacheTag("categories");

  try {
    const res = await fetch(`${LARAVEL_API_URL}/categories`, {
      headers: { Accept: "application/json", "Accept-Language": "ar" },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return extractList(json);
  } catch {
    return [];
  }
}

export async function getProductById(id) {
  "use cache";
  cacheLife("minutes");
  cacheTag("products", `product-${id}`);

  try {
    const res = await fetch(`${LARAVEL_API_URL}/products/${id}`, {
      headers: { Accept: "application/json", "Accept-Language": "ar" },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || json || null;
  } catch {
    return null;
  }
}
