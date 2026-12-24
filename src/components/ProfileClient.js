"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { logoutAction } from "@/app/actions/auth";
import ProductCard from "@/components/ProductCard";

const STATUS_BADGES = {
  pending: {
    label: "⏳ قيد المراجعة",
    className:
      "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  delivering: {
    label: "🚚 قيد التوصيل",
    className:
      "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  completed: {
    label: "✅ مكتمل",
    className:
      "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  cancelled: {
    label: "❌ ملغي",
    className:
      "border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
};

export default function ProfileClient({ user, isAdmin, orders, allProducts, ordered }) {
  const searchParams = useSearchParams();
  const initialTab = searchParams?.get("tab") || "orders";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const syncFavorites = () => {
      try {
        const saved = JSON.parse(localStorage.getItem("zain_favorites") || "[]");
        setFavoriteIds(Array.isArray(saved) ? saved : []);
      } catch {
        setFavoriteIds([]);
      }
    };
    syncFavorites();
    window.addEventListener("zain-favorites-updated", syncFavorites);
    return () => window.removeEventListener("zain-favorites-updated", syncFavorites);
  }, []);

  const favoriteProducts = allProducts.filter((p) => favoriteIds.includes(p.id));

  const tabs = [
    { id: "orders", label: "سجل طلباتي", icon: "📦" },
    { id: "security", label: "أمان الحساب", icon: "🔑" },
    { id: "favorites", label: `قائمة المفضلة (${favoriteProducts.length})`, icon: "❤️" },
    { id: "info", label: "البيانات الشخصية", icon: "👤" },
  ];

  const memberDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("ar-EG")
    : "—";

  return (
    <div className="space-y-6">
      {ordered && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-sm font-bold text-emerald-700 dark:text-emerald-400">
          تم إرسال طلبك بنجاح! يمكنك متابعة حالته من سجل طلباتك أدناه.
        </div>
      )}

      {/* بطاقة الملف الشخصي العلوية */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-2xl font-black text-white shadow-md dark:bg-[#181c28] dark:border dark:border-white/10">
            {user?.name?.charAt(0)?.toUpperCase() || "S"}
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-950 dark:text-white">
              {user?.name || "مستخدم"}
            </h1>
            <p className="text-xs font-medium text-slate-400">{user?.email}</p>
            <p className="mt-1 text-[11px] font-bold text-slate-400">
              عضو متميز منذ: {memberDate}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isAdmin && (
            <Link
              href="/admin"
              className="rounded-full border border-slate-200 bg-slate-100 px-5 py-2.5 text-xs font-bold text-slate-800 transition hover:bg-slate-200 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-200 dark:hover:bg-[#222738]"
            >
              ⚙️ لوحة التحكم
            </Link>
          )}
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-full border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-xs font-bold text-rose-600 transition hover:bg-rose-500/20 dark:text-rose-400 cursor-pointer"
            >
              🚪 تسجيل الخروج
            </button>
          </form>
        </div>
      </section>

      {/* شريط التبويبات */}
      <div className="flex flex-wrap items-center gap-2.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-black transition cursor-pointer ${
                isActive
                  ? "bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-950"
                  : "border border-slate-200/80 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-[#12151e] dark:text-slate-300 dark:hover:bg-[#181c28]"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* محتوى التبويب: سجل طلباتي */}
      {activeTab === "orders" && (
        <section className="space-y-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-white/10">
            <div>
              <h2 className="text-lg font-black text-slate-950 dark:text-white">
                سجل وتاريخ الطلبات السابقة
              </h2>
              <p className="text-xs text-slate-400">
                متابعة حالة الطلبات وتفاصيل الفواتير السابقة.
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-600 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
              {orders.length} سجل وتاريخ الطلبات السابقة
            </span>
          </div>

          {orders.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-400">
              لا توجد طلبات سابقة حتى الآن.
            </p>
          ) : (
            <div className="flex flex-col gap-3.5">
              {orders.map((order) => {
                const badge = STATUS_BADGES[order.status] || STATUS_BADGES.pending;
                const itemsCount = Array.isArray(order.items)
                  ? order.items.reduce((sum, i) => sum + Number(i.quantity || 1), 0)
                  : 0;
                const dateStr = order.created_at
                  ? new Date(order.created_at).toLocaleDateString("ar-EG")
                  : "—";

                return (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-5 py-4 transition hover:border-slate-300 dark:border-white/10 dark:bg-[#181c28]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-sm font-black text-slate-950 dark:text-white">
                          الطلب رقم #{order.id}
                        </span>
                        <span
                          className={`rounded-full border px-3 py-0.5 text-[11px] font-bold ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-400">
                        تاريخ الطلب: {dateStr} | إجمالي المنتجات: {itemsCount}
                      </p>
                    </div>

                    <div className="text-end">
                      <p className="text-[11px] text-slate-400">المبلغ الإجمالي:</p>
                      <p className="text-lg font-black text-slate-950 dark:text-white">
                        {Number(order.total_price || 0).toFixed(2)} د.أ
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* محتوى التبويب: قائمة المفضلة */}
      {activeTab === "favorites" && (
        <section className="space-y-5 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-white/10">
            <div>
              <h2 className="text-lg font-black text-slate-950 dark:text-white">
                قائمة المفضلة ❤️
              </h2>
              <p className="text-xs text-slate-400">
                المنتجات التي قمت بحفظها للرجوع إليها لاحقاً.
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-600 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
              {favoriteProducts.length} منتج
            </span>
          </div>

          {favoriteProducts.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-slate-400">
                قائمة المفضلة فارغة حالياً. اضغط على أيقونة ❤️ على أي منتج لإضافته هنا!
              </p>
              <Link
                href="/"
                className="mt-4 inline-block rounded-full bg-slate-950 px-6 py-2.5 text-xs font-black text-white dark:bg-white dark:text-slate-950"
              >
                تصفح المنتجات
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {favoriteProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* محتوى التبويب: البيانات الشخصية */}
      {activeTab === "info" && (
        <section className="space-y-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
          <h2 className="text-lg font-black text-slate-950 dark:text-white">
            البيانات الشخصية 👤
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#181c28]">
              <p className="text-xs text-slate-400">الاسم الكامل</p>
              <p className="mt-1 text-sm font-black text-slate-950 dark:text-white">
                {user?.name}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/70 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#181c28]">
              <p className="text-xs text-slate-400">البريد الإلكتروني</p>
              <p className="mt-1 text-sm font-black text-slate-950 dark:text-white">
                {user?.email}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* محتوى التبويب: أمان الحساب */}
      {activeTab === "security" && (
        <section className="space-y-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
          <h2 className="text-lg font-black text-slate-950 dark:text-white">
            أمان الحساب 🔑
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            حسابك محمي بتشفير كامل وجلسة آمنة عبر <strong>HttpOnly Cookies</strong> و <strong>Laravel Sanctum</strong>.
          </p>
        </section>
      )}
    </div>
  );
}
