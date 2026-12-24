import { getCategories, getProducts } from "@/lib/store";
import StoreConsole from "@/components/StoreConsole";

export const metadata = {
  title: "الرئيسية",
  description: "تسوق ذكي مع ZAIN PRO — منتجات أصلية 100% وتوصيل سريع.",
};

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return <StoreConsole initialProducts={products} categories={categories} />;
}
