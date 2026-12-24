import { apiFetch } from "@/lib/api";
import ProductsManagerClient from "@/components/admin/ProductsManagerClient";

export const metadata = {
  title: "إدارة المنتجات",
};

export default async function AdminProductsPage() {
  const [productsRes, categoriesRes] = await Promise.all([
    apiFetch("/admin/products", { withAuth: true, cache: "no-store" }),
    apiFetch("/admin/categories", { withAuth: true, cache: "no-store" }),
  ]);

  const products = Array.isArray(productsRes.data?.data) ? productsRes.data.data : [];
  const categories = Array.isArray(categoriesRes.data?.data) ? categoriesRes.data.data : [];

  return <ProductsManagerClient initialProducts={products} categories={categories} />;
}
