"use client";

import { useActionState } from "react";
import { placeOrderAction } from "@/app/actions/cart";

export default function CheckoutForm() {
  const [state, formAction, pending] = useActionState(placeOrderAction, null);

  return (
    <form
      action={formAction}
      className="flex max-w-xl flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-8"
    >
      {state?.error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </div>
      )}

      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-700">
          عنوان التوصيل الكامل
        </label>
        <input
          name="shipping_address"
          type="text"
          required
          placeholder="المدينة، الشارع، رقم المبنى"
          className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-700">
          رقم الهاتف للتواصل
        </label>
        <input
          name="phone"
          type="tel"
          required
          placeholder="059xxxxxxx"
          className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-700">
          ملاحظات إضافية (اختياري)
        </label>
        <textarea
          name="notes"
          rows={3}
          placeholder="أي تعليمات للمندوب..."
          className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50 cursor-pointer"
      >
        {pending ? "جاري تأكيد الطلب..." : "تأكيد وإرسال الطلب"}
      </button>
    </form>
  );
}
