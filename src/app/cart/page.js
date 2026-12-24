import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { apiFetch } from "@/lib/api";
import { getImageUrl } from "@/lib/images";
import CartItemActions from "@/components/CartItemActions";
import ClearCartButton from "@/components/ClearCartButton";

export const metadata = {
  title: "سلة المشتريات",
};

async function CartContent() {
  const res = await apiFetch("/cart", { withAuth: true, cache: "no-store" });
  const rawItems =
    res.data?.items || res.data?.data?.items || res.data?.data || res.data || [];
  const items = Array.isArray(rawItems) ? rawItems : [];

  const totalCount = items.reduce((sum, item) => sum + Number(item.quantity || 1), 0);
  const total = items.reduce((sum, item) => {
    const price = Number(item.product?.price || item.price || 0);
    return sum + price * Number(item.quantity || 1);
  }, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col items-start gap-2">
          <Link
            href="/"
            className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#12151e] dark:text-slate-300"
          >
            ← العودة للمتجر
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-black text-slate-950 dark:text-white">
              سلة المشتريات
            </h1>
            <span className="rounded-full bg-slate-950 px-3.5 py-1 text-xs font-black text-white dark:bg-white dark:text-slate-950">
              {totalCount} منتجات في السلة
            </span>
          </div>
        </div>

        {items.length > 0 && <ClearCartButton />}
      </div>

      {items.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/80 p-12 text-center dark:border-white/15 dark:bg-[#12151e]">
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            سلة المشتريات فارغة حالياً.
          </p>
          <Link
            href="/"
            className="mt-5 inline-block rounded-full bg-slate-950 px-6 py-3 text-xs font-black text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
          >
            متابعة التسوق 🛍️
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="flex flex-col gap-4">
            {items.map((item) => {
              const name = item.product?.name || item.name || "منتج";
              const price = Number(item.product?.price || item.price || 0);
              const stock = item.product?.stock;
              const lineTotal = price * Number(item.quantity || 1);
              const imageUrl =
                getImageUrl(item.product?.image || item.product?.image_url) ||
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80";

              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-slate-300 sm:p-5 dark:border-white/10 dark:bg-[#12151e] dark:hover:border-white/20"
                >
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/products/${item.product_id || item.product?.id}`}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-slate-100 dark:bg-[#181c28]"
                    >
                      <Image
                        src={imageUrl}
                        alt={name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div>
                      <h2 className="text-sm font-black text-slate-950 dark:text-white">
                        {name}
                      </h2>
                      <p className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                        {price.toFixed(2)} د.أ
                      </p>
                      {stock !== undefined && (
                        <span className="mt-1.5 inline-block rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
                          المتوفر: {stock}
                        </span>
                      )}
                    </div>
                  </div>

                  <CartItemActions
                    itemId={item.id}
                    quantity={Number(item.quantity || 1)}
                    lineTotal={lineTotal}
                  />
                </div>
              );
            })}
          </div>

          <aside className="h-fit space-y-5 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm lg:sticky lg:top-24 dark:border-white/10 dark:bg-[#12151e]">
            <h2 className="border-b border-slate-100 pb-3 text-base font-black text-slate-950 dark:border-white/10 dark:text-white">
              ملخص الطلب 📋
            </h2>

            <div className="space-y-3 text-xs font-bold">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                <span>عدد المنتجات:</span>
                <span className="text-slate-950 dark:text-white">{totalCount} قطعة</span>
              </div>
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                <span>الشحن والتوصيل:</span>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  مجاناً بمناسبة الإطلاق 🎉
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-white/10">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                المبلغ الإجمالي النهائي:
              </span>
              <span className="text-xl font-black text-slate-950 dark:text-white">
                {total.toFixed(2)} د.أ
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <Link
                href="/checkout"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 py-3.5 text-xs font-black text-white shadow-sm transition hover:bg-indigo-600 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                <span>متابعة لإتمام الطلب والدفع</span>
                <span>💳</span>
              </Link>
              <Link
                href="/"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-100 py-3 text-xs font-bold text-slate-700 transition hover:bg-slate-200 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-200 dark:hover:bg-[#222738]"
              >
                <span>متابعة التسوق</span>
                <span>🛍️</span>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function CartPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center text-slate-500">جاري تحميل السلة...</div>}>
      <CartContent />
    </Suspense>
  );
}
