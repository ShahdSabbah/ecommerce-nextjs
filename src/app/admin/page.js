import { Suspense } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

export const metadata = {
  title: "لوحة التحكم",
};

async function StatsOverview() {
  const res = await apiFetch("/admin/stats", { withAuth: true, cache: "no-store" });
  const stats = res.data?.data || {};

  const cards = [
    {
      label: "عدد المنتجات",
      value: stats.products_count ?? 0,
      sub: `${stats.categories_count ?? 0} أقسام رئيسية`,
      icon: "📦",
      href: "/admin/products",
    },
    {
      label: "إجمالي الإيرادات",
      value: `${stats.total_revenue ?? 0} د.أ`,
      sub: `من إجمالي ${stats.orders_count ?? 0} طلباً`,
      icon: "💰",
      href: "/admin/orders",
    },
    {
      label: "إجمالي الطلبات",
      value: stats.orders_count ?? 0,
      sub: "طلبات الشراء في المتجر",
      icon: "🛍️",
      href: "/admin/orders",
    },
    {
      label: "العملاء المسجلين",
      value: stats.users_count ?? 0,
      sub: "حسابات مسجلة بالنظام",
      icon: "👥",
      href: "/admin/users",
    },
  ];

  const recentOrders = Array.isArray(stats.recent_orders) ? stats.recent_orders : [];

  return (
    <div className="flex flex-col gap-6">
      {/* بطاقة مركز القيادة الفوري */}
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-sm dark:border-white/10 dark:bg-[#12151e]">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
            مركز القيادة الفوري 🚀
          </span>
          <h1 className="mt-3 text-2xl font-black text-slate-950 sm:text-3xl dark:text-white">
            نظرة عامة على متجر ZAIN
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
            متابعة فورية للمبيعات، مراقبة مستويات المخزون، إدارة الطلبات الواردة، وإصدار الفواتير والوثائق الرسمية.
          </p>
        </div>

        <Link
          href="/admin/products"
          className="rounded-full bg-slate-950 px-6 py-3 text-xs font-black text-white shadow-md transition hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400"
        >
          + إضافة منتج جديد
        </Link>
      </div>

      {/* بطاقات الإحصائيات الأربع */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/90 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-[#12151e]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-lg dark:bg-[#181c28]">
                {card.icon}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-2xl font-black text-slate-950 dark:text-white">
                {card.value}
              </p>
              <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                <span>{card.sub}</span>
                <span className="transition-transform group-hover:-translate-x-1">←</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* القسم السفلي: أحدث الطلبات + إجراءات الإدارة السريعة */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 lg:col-span-5 dark:border-white/10 dark:bg-[#12151e]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-black text-slate-950 dark:text-white">
              أحدث الطلبات الواردة 🛍️
            </h2>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              مباشر
            </span>
          </div>

          {recentOrders.length === 0 ? (
            <p className="text-sm text-slate-500">لا توجد طلبات حديثة.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 text-sm dark:border-white/10 dark:bg-[#181c28]"
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      الطلب رقم #{order.id}
                    </p>
                    <p className="text-[11px] text-slate-400">{order.status}</p>
                  </div>
                  <strong className="text-sm font-black text-slate-950 dark:text-white">
                    {order.total_price} د.أ
                  </strong>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 lg:col-span-7 dark:border-white/10 dark:bg-[#12151e]">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-slate-950 dark:text-white">
                إجراءات الإدارة السريعة
              </h2>
              <p className="text-xs text-slate-400">
                اختصارات مباشرة للوظائف الأكثر استخداماً
              </p>
            </div>
            <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
              6 وحدات إدارية
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Link
              href="/admin/categories"
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-indigo-500 dark:border-white/10 dark:bg-[#181c28]"
            >
              <span className="text-xl">📁</span>
              <p className="mt-3 text-sm font-black text-slate-950 dark:text-white">
                التصنيفات ({stats.categories_count ?? 0})
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                إضافة أقسام وتعديلها وحذفها
              </p>
            </Link>

            <Link
              href="/admin/orders"
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-indigo-500 dark:border-white/10 dark:bg-[#181c28]"
            >
              <span className="text-xl">🛍️</span>
              <p className="mt-3 text-sm font-black text-slate-950 dark:text-white">
                الطلبات ({stats.orders_count ?? 0})
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                تحديث حالات الطلبات والفواتير
              </p>
            </Link>

            <Link
              href="/admin/documents"
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition hover:border-indigo-500 dark:border-white/10 dark:bg-[#181c28]"
            >
              <span className="text-xl">📄</span>
              <p className="mt-3 text-sm font-black text-slate-950 dark:text-white">
                الوثائق والملفات ({stats.documents_count ?? 0})
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                تحميل وإدارة المستندات الرسمية
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<div className="text-slate-500">جاري تحميل الإحصائيات...</div>}>
      <StatsOverview />
    </Suspense>
  );
}
