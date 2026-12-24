"use client";

import { useTransition } from "react";
import { clearCartAction } from "@/app/actions/cart";

export default function ClearCartButton() {
  const [isPending, startTransition] = useTransition();

  const handleClear = () => {
    if (!confirm("هل أنت متأكد من إفراغ السلة بالكامل؟")) return;
    startTransition(async () => {
      await clearCartAction();
    });
  };

  return (
    <button
      type="button"
      onClick={handleClear}
      disabled={isPending}
      className="flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-400 cursor-pointer"
    >
      <span>🗑️</span>
      <span>{isPending ? "جاري الإفراغ..." : "إفراغ السلة بالكامل"}</span>
    </button>
  );
}
