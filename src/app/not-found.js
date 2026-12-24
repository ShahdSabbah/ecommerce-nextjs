import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-4 rounded-xl border border-zinc-200 bg-white p-8">
      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
        404 — غير موجود
      </span>
      <h1 className="text-2xl font-bold text-zinc-900">
        عذراً، الصفحة أو المنتج غير موجود
      </h1>
      <p className="text-zinc-600">
        يبدو أن الرابط الذي طلبته غير صحيح أو تم حذف المنتج من المتجر.
      </p>
      <Link
        href="/store"
        className="mt-2 rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
      >
        العودة إلى المتجر
      </Link>
    </section>
  );
}
