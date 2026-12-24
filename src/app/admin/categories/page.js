import { apiFetch } from "@/lib/api";
import CategoriesManagerClient from "@/components/admin/CategoriesManagerClient";

export const metadata = {
  title: "إدارة الأقسام",
};

export default async function AdminCategoriesPage() {
  const res = await apiFetch("/admin/categories", { withAuth: true, cache: "no-store" });
  const categories = Array.isArray(res.data?.data) ? res.data.data : [];

  return <CategoriesManagerClient initialCategories={categories} />;
}
