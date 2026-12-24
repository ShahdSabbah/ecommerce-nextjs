"use client";

export default function StoreError({ error, retry }) {
  return (
    <section className="flex flex-col items-start gap-4 rounded-xl border border-red-200 bg-red-50 p-8">
      <h2 className="text-xl font-bold text-red-900">
        حدث خطأ أثناء تحميل المتجر
      </h2>
      <p className="text-sm text-red-700">
        {error?.message || "تعذر الاتصال بالخادم، يرجى المحاولة مرة أخرى."}
      </p>
      <button
        onClick={() => retry()}
        className="rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-800"
      >
        إعادة المحاولة
      </button>
    </section>
  );
}
