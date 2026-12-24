"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const ADMIN_LINKS = [
  { href: "/admin", label: "نظرة عامة", icon: "📊" },
  { href: "/admin/categories", label: "التصنيفات", icon: "📁" },
  { href: "/admin/products", label: "المنتجات", icon: "📦" },
  { href: "/admin/orders", label: "الطلبات", icon: "🛍️" },
  { href: "/admin/users", label: "المستخدمين", icon: "👥" },
  { href: "/admin/documents", label: "الوثائق والملفات", icon: "📄" },
];

export default function AdminSidebar({ user }) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-200/80 bg-white/95 p-5 lg:min-h-screen lg:w-68 lg:border-b-0 lg:border-l dark:border-white/10 dark:bg-[#0c0e14]">
      <div>
        <Link href="/" className="mb-8 flex items-center gap-3 px-2" title="العودة للمتجر">
          <Image
            src="/favicon.svg"
            alt="ZAIN"
            width={36}
            height={36}
            className="h-9 w-9 rounded-2xl shadow-sm"
          />
          <div>
            <p className="text-lg font-black leading-none text-slate-950 dark:text-white">
              ZAIN
            </p>
            <p className="mt-1 text-[11px] font-medium text-slate-400">
              لوحة التحكم الإدارية PRO
            </p>
          </div>
        </Link>

        <p className="mb-3 px-3 text-[11px] font-bold text-slate-400">
          القائمة الرئيسية
        </p>

        <nav className="flex flex-col gap-1.5">
          {ADMIN_LINKS.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-full px-4 py-3 text-sm font-bold transition-all ${
                  isActive
                    ? "bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-950"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#141824] dark:text-slate-200 dark:hover:bg-[#1c2132]"
        >
          <span>🏪</span>
          <span>العودة للمتجر</span>
        </Link>

        {user && (
          <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-white/10 dark:bg-[#12151e]">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white dark:bg-white dark:text-slate-950">
              {user.name?.charAt(0)?.toUpperCase() || "A"}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-black text-slate-950 dark:text-white">
                {user.name}
              </p>
              <span className="inline-block rounded-md bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
                {user.is_super_admin ? "مدير عام 👑" : "مدير"}
              </span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
