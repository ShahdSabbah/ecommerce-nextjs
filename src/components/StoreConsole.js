"use client";

import { useState, useEffect, useRef } from "react";
import ProductCard from "@/components/ProductCard";

function getCategoryIcon(name = "") {
  const lower = name.toLowerCase();
  if (lower.includes("عطور") || lower.includes("perfume")) return "🌸";
  if (lower.includes("ملابس") || lower.includes("cloth")) return "👗";
  if (lower.includes("إكسسوار") || lower.includes("accessor")) return "🏷️";
  if (lower.includes("إلكترون") || lower.includes("electron")) return "⚡";
  if (lower.includes("أثاث") || lower.includes("furnit")) return "👜";
  if (lower.includes("أحذية") || lower.includes("shoe")) return "👟";
  return "✨";
}

export default function StoreConsole({ initialProducts, categories }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(12);
  const loaderRef = useRef(null);

  const filteredProducts = initialProducts.filter((p) => {
    const q = searchQuery.toLowerCase().trim();
    const catName =
      p.category?.name ||
      categories.find((c) => c.id === p.category_id)?.name ||
      "";

    const matchesSearch =
      !q ||
      p.name?.toLowerCase().includes(q) ||
      p.description?.toLowerCase().includes(q) ||
      catName.toLowerCase().includes(q);

    if (!matchesSearch) return false;
    if (selectedCategory !== "all") {
      return String(p.category_id) === String(selectedCategory);
    }
    return true;
  });

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setVisibleCount(12);
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setVisibleCount(12);
  };

  const hasMore = visibleCount < filteredProducts.length;
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  useEffect(() => {
    const el = loaderRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => prev + 12);
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore]);

  return (
    <div>
      {/* شريط الروابط والمعلومات العلوي */}
      <div className="mb-4 flex flex-wrap items-center gap-2.5 px-2 py-2 text-xs text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-[#12151e]/80">
          🌐 zain-store.com
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-[#12151e]/80">
          ✉️ support@zain-store.com
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 shadow-2xs backdrop-blur-md dark:border-white/10 dark:bg-[#12151e]/80">
          📞 +962 79 000 0000
        </span>
      </div>

      {/* كونسول البحث والأقسام ZAIN PRO */}
      <section className="mb-12 overflow-hidden rounded-[2.5rem] border-2 border-slate-950 bg-white shadow-2xl shadow-slate-900/10 transition-all dark:border-white/15 dark:bg-[#12151e] dark:shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-6 py-3.5 text-xs font-bold text-white dark:border-white/10 dark:bg-[#0a0c12]">
          <div className="flex items-center gap-2">
            <span className="text-sm text-amber-300">✦</span>
            <span>تسوق ذكي مع ZAIN PRO</span>
          </div>
          <div className="hidden items-center gap-2 text-[11px] font-medium text-slate-300 sm:flex dark:text-slate-400">
            <span>❄️</span>
            <span>منتجات أصلية 100% · توصيل سريع لكافة المحافظات</span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="relative mb-4 flex items-center rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-inner transition-all focus-within:border-slate-950 focus-within:bg-white dark:border-white/10 dark:bg-[#181c28] dark:focus-within:border-white/30 dark:focus-within:bg-[#1e2333]">
            <span className="mx-1 shrink-0 font-bold text-slate-400">+</span>
            <input
              type="text"
              placeholder='ابحث عن المنتجات: "عطر رجالي"، "سماعات بلوتوث"، "ساعة"...'
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full bg-transparent text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                className="mx-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-slate-200/60 text-xs text-slate-400 transition hover:text-slate-600 dark:bg-white/10 dark:hover:text-white cursor-pointer"
                title="تفريغ البحث"
              >
                ✕
              </button>
            )}
            <div className="mx-1 flex shrink-0 items-center gap-2">
              <span className="hidden text-sm text-slate-400 sm:inline" title="بحث صوتي">
                🎙️
              </span>
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-white shadow-sm transition hover:bg-slate-800 active:scale-95 dark:bg-[#e2e8f0] dark:text-slate-950 dark:hover:bg-[#d0d8e4] cursor-pointer"
                title="بحث"
              >
                ←
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => handleCategorySelect("all")}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 transition-all active:scale-95 cursor-pointer ${
                selectedCategory === "all"
                  ? "border border-slate-950 bg-slate-950 text-white shadow-md dark:border-white/20 dark:bg-[#e2e8f0] dark:text-slate-950"
                  : "border border-slate-200/90 bg-[#f1f5f9] text-slate-800 hover:bg-[#e2e8f0] dark:border-white/10 dark:bg-[#181c28] dark:text-slate-200 dark:hover:bg-[#222738]"
              }`}
            >
              <span>✨</span>
              <span>كل المنتجات</span>
            </button>

            {categories.map((cat) => {
              const isSelected = String(selectedCategory) === String(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 transition-all active:scale-95 cursor-pointer ${
                    isSelected
                      ? "border border-slate-950 bg-slate-950 text-white shadow-md dark:border-white/20 dark:bg-[#e2e8f0] dark:text-slate-950"
                      : "border border-slate-200/90 bg-[#f1f5f9] text-slate-800 hover:bg-[#e2e8f0] dark:border-white/10 dark:bg-[#181c28] dark:text-slate-200 dark:hover:bg-[#222738]"
                  }`}
                >
                  <span>{getCategoryIcon(cat.name)}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* عنوان قسم المنتجات */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-1">
        <h2 className="text-2xl font-black text-slate-950 dark:text-white">
          تشكيلة المنتجات المختارة
        </h2>
        <span className="rounded-full border border-slate-200/80 bg-white/80 px-4 py-1.5 text-xs font-bold text-slate-600 shadow-2xs dark:border-white/10 dark:bg-[#12151e] dark:text-slate-300">
          عرض {visibleProducts.length} من {filteredProducts.length} منتج
        </span>
      </div>

      {/* شبكة المنتجات (4 أعمدة) */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-12 text-center text-slate-500 dark:border-white/15 dark:bg-[#12151e]/70">
          لا توجد منتجات مطابقة للبحث.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isCategoryHighlighted={String(selectedCategory) === String(product.category_id)}
              />
            ))}
          </div>

          {hasMore && (
            <div ref={loaderRef} className="mt-10 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 12)}
                className="rounded-full border border-slate-200 bg-white px-7 py-3 text-xs font-black text-slate-900 shadow-sm transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#12151e] dark:text-white dark:hover:bg-[#181c28] cursor-pointer"
              >
                عرض المزيد من المنتجات ↓
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
