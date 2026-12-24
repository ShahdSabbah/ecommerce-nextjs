"use client";

import { useActionState } from "react";
import { createProductAction } from "@/app/actions/admin";

export default function AddProductForm({ categories }) {
  const [state, formAction, pending] = useActionState(createProductAction, null);

  return (
    <form
      action={formAction}
      className="grid gap-4 rounded-2xl border border-zinc-200 bg-white p-6 sm:grid-cols-2"
    >
      <h2 className="sm:col-span-2 text-lg font-bold text-zinc-900">إضافة منتج جديد</h2>

      {state?.error && (
        <div className="sm:col-span-2 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
          {state.error}
        </div>
      )}
      {state?.success && (
        <div className="sm:col-span-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
          {state.success}
        </div>
      )}

      <input
        name="name"
        type="text"
        required
        placeholder="اسم المنتج"
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
      />

      <select
        name="category_id"
        required
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
      >
        <option value="">اختر القسم...</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        name="price"
        type="number"
        step="0.01"
        min="0"
        required
        placeholder="السعر ($)"
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
      />

      <input
        name="stock"
        type="number"
        min="0"
        required
        placeholder="الكمية بالمخزون"
        className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
      />

      <textarea
        name="description"
        rows={2}
        placeholder="وصف المنتج (اختياري)"
        className="sm:col-span-2 rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
      />

      <button
        type="submit"
        disabled={pending}
        className="sm:col-span-2 w-fit rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50 cursor-pointer"
      >
        {pending ? "جاري الحفظ..." : "إضافة المنتج"}
      </button>
    </form>
  );
}
