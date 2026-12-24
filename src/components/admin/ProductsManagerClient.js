"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createProductAction,
  deleteProductAction,
  updateProductAction,
} from "@/app/actions/admin";

export default function ProductsManagerClient({ initialProducts, categories }) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category_id: categories[0]?.id || "",
    price: "",
    stock: "10",
    description: "",
  });

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      selectedCategory === "all" || String(p.category_id) === String(selectedCategory);
    return matchesSearch && matchesCat;
  });

  function openCreateModal() {
    setEditingProduct(null);
    setFormData({
      name: "",
      category_id: categories[0]?.id || "",
      price: "",
      stock: "10",
      description: "",
    });
    setIsModalOpen(true);
  }

  function openEditModal(prod) {
    setEditingProduct(prod);
    setFormData({
      name: prod.name || "",
      category_id: prod.category_id || categories[0]?.id || "",
      price: prod.price || "",
      stock: prod.stock ?? "0",
      description: prod.description || "",
    });
    setIsModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    const res = editingProduct
      ? await updateProductAction(editingProduct.id, formData)
      : await createProductAction(formData);

    setIsSubmitting(false);
    if (!res.ok) {
      setFeedback({ type: "error", text: res.message });
      return;
    }

    setIsModalOpen(false);
    setFeedback({ type: "success", text: res.message });
    router.refresh();
  }

  async function handleDelete(prod) {
    if (!confirm(`هل أنت متأكد من حذف المنتج "${prod.name}"؟`)) return;
    const res = await deleteProductAction(prod.id);
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== prod.id));
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
        <div>
          <h1 className="text-xl font-black text-slate-950 dark:text-white">المنتجات 📦</h1>
          <p className="mt-0.5 text-xs text-slate-400">
            التحكم المباشر بكتالوج المنتجات والأسعار والمخزون
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="flex items-center gap-2 self-start rounded-full bg-slate-950 px-6 py-3 text-xs font-black text-white shadow-sm transition hover:bg-slate-800 active:scale-95 sm:self-auto dark:bg-[#e2e8f0] dark:text-slate-950 dark:hover:bg-[#cbd5e1] cursor-pointer"
        >
          <span>➕</span>
          <span>إضافة منتج جديد</span>
        </button>
      </div>

      {feedback && (
        <div
          className={`rounded-2xl px-4 py-3 text-xs font-bold ${
            feedback.type === "error"
              ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400"
              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="relative w-full sm:w-80">
          <span className="absolute top-1/2 right-4 -translate-y-1/2 text-sm text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="ابحث عن اسم المنتج..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-slate-200/80 bg-white py-2.5 pr-11 pl-4 text-xs font-bold text-slate-900 shadow-xs outline-none transition focus:border-slate-950 dark:border-white/10 dark:bg-[#181c28] dark:text-white"
          />
        </div>

        <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 text-xs font-bold sm:w-auto">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`whitespace-nowrap rounded-full px-4 py-2 transition cursor-pointer ${
              selectedCategory === "all"
                ? "bg-slate-950 text-white dark:bg-[#e2e8f0] dark:text-slate-950"
                : "border border-slate-200/80 bg-white text-slate-700 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300"
            }`}
          >
            الكل ({products.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 transition cursor-pointer ${
                String(selectedCategory) === String(cat.id)
                  ? "bg-slate-950 text-white dark:bg-[#e2e8f0] dark:text-slate-950"
                  : "border border-slate-200/80 bg-white text-slate-700 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-[#12151e]">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-200/80 bg-slate-50/80 font-black text-slate-500 uppercase dark:border-white/10 dark:bg-[#0e111a] dark:text-slate-400">
              <tr>
                <th className="px-6 py-4">المنتج</th>
                <th className="px-6 py-4">القسم</th>
                <th className="px-6 py-4">السعر</th>
                <th className="px-6 py-4">المخزون</th>
                <th className="px-6 py-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filteredProducts.map((prod) => (
                <tr key={prod.id} className="transition hover:bg-slate-50/60 dark:hover:bg-white/5">
                  <td className="px-6 py-4 font-black text-slate-950 dark:text-white">
                    {prod.name}
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 dark:bg-white/10 dark:text-slate-300">
                      {prod.category?.name || "—"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-black text-slate-950 dark:text-white">
                    {prod.price} د.أ
                  </td>
                  <td className="px-6 py-4 font-bold">{prod.stock}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(prod)}
                        className="rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 cursor-pointer"
                      >
                        ✏️ تعديل
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(prod)}
                        className="rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-400 cursor-pointer"
                      >
                        🗑️ حذف
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-lg space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12151e]"
          >
            <h2 className="text-lg font-black text-slate-950 dark:text-white">
              {editingProduct ? "تعديل المنتج" : "إضافة منتج جديد"}
            </h2>

            <input
              type="text"
              required
              placeholder="اسم المنتج"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            />

            <select
              required
              value={formData.category_id}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                step="0.01"
                min="0"
                required
                placeholder="السعر"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
              />
              <input
                type="number"
                min="0"
                required
                placeholder="المخزون"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
              />
            </div>

            <textarea
              rows={3}
              placeholder="وصف المنتج"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded-full border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-600 dark:border-white/10 dark:text-slate-300 cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-full bg-slate-950 px-6 py-2.5 text-xs font-black text-white dark:bg-white dark:text-slate-950 cursor-pointer"
              >
                {isSubmitting ? "جاري الحفظ..." : "حفظ"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
