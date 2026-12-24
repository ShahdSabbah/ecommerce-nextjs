"use client";

import { useTransition } from "react";
import { removeCartItemAction, updateCartItemAction } from "@/app/actions/cart";

export default function CartItemActions({ itemId, quantity, lineTotal }) {
  const [isPending, startTransition] = useTransition();

  const handleQty = (newQty) => {
    if (newQty < 1) return;
    startTransition(async () => {
      await updateCartItemAction(itemId, newQty);
    });
  };

  const handleRemove = () => {
    startTransition(async () => {
      await removeCartItemAction(itemId);
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
      <div className="flex items-center rounded-full border border-slate-200 bg-slate-100 px-2 py-1 dark:border-white/10 dark:bg-[#181c28]">
        <button
          type="button"
          onClick={() => handleQty(quantity - 1)}
          disabled={isPending || quantity <= 1}
          className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-black text-slate-700 transition hover:bg-slate-200 disabled:opacity-40 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
        >
          -
        </button>
        <span className="min-w-8 text-center text-xs font-black text-slate-950 dark:text-white">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => handleQty(quantity + 1)}
          disabled={isPending}
          className="flex h-7 w-7 items-center justify-center rounded-full text-sm font-black text-slate-700 transition hover:bg-slate-200 disabled:opacity-40 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
        >
          +
        </button>
      </div>

      <p className="min-w-[85px] text-end text-sm font-black text-slate-950 dark:text-white">
        {lineTotal.toFixed(2)} د.أ
      </p>

      <button
        type="button"
        onClick={handleRemove}
        disabled={isPending}
        title="حذف المنتج"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-sm text-slate-500 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 cursor-pointer"
      >
        🗑️
      </button>
    </div>
  );
}
