import { apiFetch } from "@/lib/api";
import OrdersManagerClient from "@/components/admin/OrdersManagerClient";

export const metadata = {
  title: "إدارة الطلبات",
};

export default async function AdminOrdersPage() {
  const res = await apiFetch("/admin/orders", { withAuth: true, cache: "no-store" });
  const orders = Array.isArray(res.data?.data) ? res.data.data : [];

  return <OrdersManagerClient initialOrders={orders} />;
}
