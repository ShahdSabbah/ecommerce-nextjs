"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { getImageUrl } from "@/lib/images";
import AddToCartButton from "@/components/AddToCartButton";

function subscribeFavorites(callback) {
  window.addEventListener("zain-favorites-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("zain-favorites-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getFavoritesSnapshot() {
  try {
    return localStorage.getItem("zain_favorites") || "[]";
  } catch {
    return "[]";
  }
}

export default function ProductCard({ product, isCategoryHighlighted = false }) {
  const favoritesRaw = useSyncExternalStore(
    subscribeFavorites,
    getFavoritesSnapshot,
    () => "[]"
  );

  let favoriteList = [];
  try {
    const parsed = JSON.parse(favoritesRaw);
    favoriteList = Array.isArray(parsed) ? parsed : [];
  } catch {
    favoriteList = [];
  }

  const isFavorite = favoriteList.includes(product.id);

  const toggleFavorite = () => {
    try {
      const next = isFavorite
        ? favoriteList.filter((id) => id !== product.id)
        : [...favoriteList, product.id];
      localStorage.setItem("zain_favorites", JSON.stringify(next));
      window.dispatchEvent(new Event("zain-favorites-updated"));
    } catch {
      // ignore storage errors
    }
  };

  const imageUrl =
    getImageUrl(product.image || product.image_url) ||
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80";

  const stock = Number(product.stock ?? 0);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10 dark:bg-[#12151e] dark:shadow-[0_8px_25px_rgba(0,0,0,0.4)]">
      <div className="relative mb-3.5 h-52 w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-[#1a1e2d]">
        <Link href={`/products/${product.id}`} className="block h-full w-full">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={toggleFavorite}
          title={isFavorite ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-[#f1f5f9]/90 text-sm shadow-xs backdrop-blur-md transition hover:scale-110 active:scale-90 dark:border-white/10 dark:bg-[#181c28]/90 cursor-pointer"
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between px-1">
        <div>
          <div className="mb-2.5 flex items-center justify-between gap-1">
            <span
              className={`flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                isCategoryHighlighted
                  ? "border border-slate-950 bg-slate-950 font-black text-white shadow-xs dark:border-white/20 dark:bg-[#e2e8f0] dark:text-slate-950"
                  : "border border-slate-200/60 bg-slate-100 text-slate-800 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
              }`}
            >
              {isCategoryHighlighted && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              )}
              {product.category?.name || "عام"}
            </span>

            {stock > 5 ? (
              <span className="flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-800/40 dark:bg-emerald-950/40 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>متوفر ({stock})</span>
              </span>
            ) : stock > 0 ? (
              <span className="flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:border-amber-800/40 dark:bg-amber-950/40 dark:text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span>قليل ({stock})</span>
              </span>
            ) : (
              <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                نفدت الكمية
              </span>
            )}
          </div>

          <Link href={`/products/${product.id}`}>
            <h3 className="mb-1 line-clamp-1 text-base font-black text-slate-950 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">
              {product.name}
            </h3>
          </Link>

          <p className="mb-3 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
            {product.description || "منتج أصلي مختار بعناية من متجر ZAIN."}
          </p>
        </div>

        <div className="mt-2 flex flex-col gap-3 border-t border-slate-100 pt-3 dark:border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">السعر</span>
            <span className="text-lg font-black text-slate-950 dark:text-white">
              {product.price} د.أ
            </span>
          </div>
          <AddToCartButton productId={product.id} stock={stock} />
        </div>
      </div>
    </article>
  );
}
