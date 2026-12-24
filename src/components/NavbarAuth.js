import Link from "next/link";
import { getCurrentUser } from "@/app/actions/auth";
import { apiFetch } from "@/lib/api";
import NavbarProfileMenu from "@/components/NavbarProfileMenu";

export default async function NavbarAuth() {
  const user = await getCurrentUser();

  let cartCount = 0;
  if (user) {
    const cartRes = await apiFetch("/cart", { withAuth: true, cache: "no-store" });
    const rawItems = cartRes.data?.items || cartRes.data?.data?.items || cartRes.data?.data || [];
    cartCount = Array.isArray(rawItems)
      ? rawItems.reduce((sum, item) => sum + Number(item.quantity || 1), 0)
      : 0;
  }

  const isAdmin =
    user?.is_super_admin ||
    user?.role === "admin" ||
    user?.roles?.some((r) => ["admin", "super-admin", "category-manager"].includes(r.name));

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <Link
        href="/cart"
        className="flex h-10 items-center gap-2 rounded-full border border-slate-200/90 bg-[#f1f5f9] px-3.5 text-slate-900 shadow-2xs transition hover:bg-[#e2e8f0] active:scale-95 dark:border-white/10 dark:bg-[#181c28] dark:text-white dark:hover:bg-[#202538]"
        title="سلة المشتريات"
      >
        <svg
          className="h-4 w-4 text-slate-700 dark:text-slate-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <span
          className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-black ${
            cartCount > 0
              ? "bg-slate-950 text-white dark:bg-[#e2e8f0] dark:text-slate-950"
              : "bg-slate-200/80 text-slate-600 dark:bg-white/15 dark:text-slate-400"
          }`}
        >
          {cartCount}
        </span>
      </Link>

      {user ? (
        <NavbarProfileMenu user={user} isAdmin={isAdmin} />
      ) : (
        <Link
          href="/login"
          className="flex h-10 items-center gap-1.5 rounded-full bg-slate-950 px-4 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800 active:scale-95 sm:px-5 dark:bg-[#e2e8f0] dark:text-slate-950 dark:hover:bg-[#d0d8e4]"
        >
          <span>تسجيل الدخول</span>
          <span className="rotate-180">→</span>
        </Link>
      )}
    </div>
  );
}
