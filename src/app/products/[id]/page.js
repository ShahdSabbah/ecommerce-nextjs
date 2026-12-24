import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/store";
import { getImageUrl } from "@/lib/api";
import AddToCartButton from "@/components/AddToCartButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return { title: "المنتج غير موجود" };
  }

  const imageUrl = getImageUrl(product.image || product.image_url);

  return {
    title: product.name,
    description: product.description || `اشتري ${product.name} من متجر ZAIN بسعر $${product.price}`,
    openGraph: {
      title: `${product.name} | ZAIN Store`,
      description: product.description || `بسعر $${product.price}`,
      ...(imageUrl ? { images: [{ url: imageUrl }] } : {}),
    },
  };
}

async function ProductDetails({ params }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const imageUrl = getImageUrl(product.image || product.image_url);

  return (
    <div className="grid gap-8 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-10 lg:grid-cols-2">
      <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-zinc-100">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-zinc-400">
            لا توجد صورة للمنتج
          </div>
        )}
      </div>

      <div className="flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-4">
          {product.category?.name && (
            <span className="w-fit rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
              {product.category.name}
            </span>
          )}
          <h1 className="text-3xl font-bold text-zinc-900">{product.name}</h1>
          <p className="text-2xl font-bold text-emerald-700">${product.price}</p>
          <p className="leading-relaxed text-zinc-600">
            {product.description || "لا يوجد وصف إضافي لهذا المنتج."}
          </p>
          {typeof product.stock === "number" && (
            <p className="text-sm text-zinc-500">
              المتوفر بالمخزون: <strong>{product.stock}</strong> قطعة
            </p>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <AddToCartButton productId={product.id} stock={product.stock} />
          <Link
            href="/store"
            className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100"
          >
            ← العودة إلى المتجر
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<div className="p-8 text-zinc-500">جاري تحميل تفاصيل المنتج...</div>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
