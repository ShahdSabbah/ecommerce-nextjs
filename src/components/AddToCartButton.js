"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { addToCartAction } from "@/app/actions/cart";

export default function AddToCartButton({ productId, stock }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [feedback, setFeedback] = useState(null);

  const outOfStock = typeof stock === "number" && stock <= 0;

  const handleAdd = () => {
    setFeedback(null);
    startTransition(async () => {
      const res = await addToCartAction(productId, 1);
      if (res.requiresAuth) {
        router.push("/login");
        return;
      }
      setFeedback(res);
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleAdd}
        disabled={isPending || outOfStock}
        className="w-full rounded-full bg-slate-950 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-slate-950 dark:hover:bg-indigo-400 cursor-pointer"
      >
        {outOfStock
          ? "نفدت الكمية"
          : isPending
          ? "جاري الإضافة..."
          : "أضف إلى السلة"}
      </button>

      {feedback?.message && (
        <p
          className={`text-xs font-medium ${
            feedback.ok ? "text-emerald-600" : "text-red-600"
          }`}
        >
          {feedback.message}
        </p>
      )}
    </div>
  );
}
