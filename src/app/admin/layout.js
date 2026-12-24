import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/app/actions/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";
import ThemeToggle from "@/components/ThemeToggle";

async function AdminShell({ children }) {
  const user = await getCurrentUser();
  const isAdmin =
    user?.is_super_admin ||
    user?.role === "admin" ||
    user?.roles?.some((r) => ["admin", "super-admin", "category-manager"].includes(r.name));

  if (!user || !isAdmin) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <AdminSidebar user={user} />

      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 bg-white/80 px-6 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#0c0e14]/90">
          <div>
            <h2 className="text-base font-black text-slate-950 dark:text-white">
              مرحباً بك، {user.name} 👋
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              إدارة متجر ZAIN الشاملة
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ThemeToggle />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              المتجر متاح للزبائن
            </span>
            <Link
              href="/profile"
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#141824] dark:text-slate-200"
            >
              👤 حسابي
            </Link>
            <Link
              href="/"
              className="rounded-full bg-slate-950 px-4 py-2 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
            >
              🏪 المتجر
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6 sm:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <Suspense fallback={<div className="p-10 text-center text-slate-500">جاري تحميل لوحة التحكم...</div>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
