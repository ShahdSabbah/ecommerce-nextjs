"use client";

import { useActionState } from "react";
import { createCategoryAction } from "@/app/actions/admin";

export default function AddCategoryForm() {
  const [state, formAction, pending] = useActionState(createCategoryAction, null);

  return (
    <form
      action={formAction}
      className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6"
    >
      <h2 className="text-lg font-bold text-zinc-900">إضافة قسم جديد</h2>

      {state?.error && (
        <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{state.error}</div>
      )}
      {state?.success && (
        <div className="rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">{state.success}</div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="name"
          type="text"
          required
          placeholder="اسم القسم"
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
        />
        <input
          name="description"
          type="text"
          placeholder="وصف مختصر (اختياري)"
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-900"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-fit rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50 cursor-pointer"
      >
        {pending ? "جاري الحفظ..." : "إضافة القسم"}
      </button>
    </form>
  );
}
