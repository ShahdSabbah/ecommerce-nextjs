import { apiFetch } from "@/lib/api";
import UsersManagerClient from "@/components/admin/UsersManagerClient";

export const metadata = {
  title: "إدارة المستخدمين",
};

export default async function AdminUsersPage() {
  const res = await apiFetch("/admin/users", { withAuth: true, cache: "no-store" });
  const users = Array.isArray(res.data?.data) ? res.data.data : [];

  return <UsersManagerClient initialUsers={users} />;
}
