import { Suspense } from "react";
import Link from "next/link";
import { getCategories, getProducts } from "@/lib/store";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "المتجر",
  description: "استكشف جميع منتجات متجر ZAIN المصنفة حسب الأقسام.",
};

async function StoreContent({ searchParams }) {
  const params = await searchParams;
  const selectedCategory = params?.category || "";

  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  const filteredProducts = selectedCategory
    ? products.filter((p) => String(p.category_id) === String(selectedCategory))
    : products;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/store"
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            !selectedCategory
              ? "bg-zinc-900 text-white"
              : "border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-900"
          }`}
        >
          الكل ({products.length})
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/store?category=${cat.id}`}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              String(selectedCategory) === String(cat.id)
                ? "bg-zinc-900 text-white"
                : "border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-900"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-10 text-center text-zinc-500">
          لا توجد منتجات مطابقة في هذا القسم.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function StorePage({ searchParams }) {
  return (
    <section className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold text-zinc-900">جميع المنتجات</h1>
        <p className="mt-1 text-zinc-600">تصفح أحدث منتجات متجر ZAIN</p>
      </div>

      <Suspense fallback={<div className="py-12 text-zinc-500">جاري تحميل المنتجات...</div>}>
        <StoreContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
