import { Suspense } from "react";
import { apiFetch } from "@/lib/api";
import { getCurrentUser } from "@/app/actions/auth";
import { getProducts } from "@/lib/store";
import ProfileClient from "@/components/ProfileClient";

export const metadata = {
  title: "حسابي وطلباتي",
};

async function ProfileContent({ searchParams }) {
  const params = await searchParams;
  const ordered = params?.ordered === "1";

  const [user, ordersRes, allProducts] = await Promise.all([
    getCurrentUser(),
    apiFetch("/orders", { withAuth: true, cache: "no-store" }),
    getProducts(),
  ]);

  const rawOrders = ordersRes.data?.data || ordersRes.data || [];
  const orders = Array.isArray(rawOrders) ? rawOrders : [];

  const isAdmin =
    user?.is_super_admin ||
    user?.role === "admin" ||
    user?.roles?.some((r) => ["admin", "super-admin", "category-manager"].includes(r.name));

  return (
    <ProfileClient
      user={user}
      isAdmin={isAdmin}
      orders={orders}
      allProducts={allProducts}
      ordered={ordered}
    />
  );
}

export default function ProfilePage({ searchParams }) {
  return (
    <Suspense fallback={<div className="py-12 text-center text-slate-500">جاري تحميل الحساب...</div>}>
      <ProfileContent searchParams={searchParams} />
    </Suspense>
  );
}
