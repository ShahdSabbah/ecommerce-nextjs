"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createCategoryAction,
  deleteCategoryAction,
  updateCategoryAction,
} from "@/app/actions/admin";

export default function CategoriesManagerClient({ initialCategories }) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const filteredCategories = categories.filter((cat) =>
    cat.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function openCreateModal() {
    setEditingCategory(null);
    setName("");
    setDescription("");
    setFeedback(null);
    setIsModalOpen(true);
  }

  function openEditModal(cat) {
    setEditingCategory(cat);
    setName(cat.name || "");
    setDescription(cat.description || "");
    setFeedback(null);
    setIsModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setIsSubmitting(true);

    const res = editingCategory
      ? await updateCategoryAction(editingCategory.id, { name, description })
      : await createCategoryAction({ name, description });

    setIsSubmitting(false);
    if (!res.ok) {
      setFeedback({ type: "error", text: res.message });
      return;
    }

    setIsModalOpen(false);
    setFeedback({ type: "success", text: res.message });
    router.refresh();
  }

  async function handleDelete(cat) {
    if (!confirm(`هل أنت متأكد من حذف قسم "${cat.name}"؟`)) return;
    const res = await deleteCategoryAction(cat.id);
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== cat.id));
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
        <div>
          <h1 className="text-xl font-black text-slate-950 dark:text-white">التصنيفات 📁</h1>
          <p className="mt-0.5 text-xs text-slate-400">
            عرض وتنظيم وتعديل أقسام المتجر المحفوظة مباشرة في قاعدة البيانات
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="flex items-center gap-2 self-start rounded-full bg-slate-950 px-6 py-3 text-xs font-black text-white shadow-sm transition hover:bg-slate-800 active:scale-95 sm:self-auto dark:bg-[#e2e8f0] dark:text-slate-950 dark:hover:bg-[#cbd5e1] cursor-pointer"
        >
          <span>➕</span>
          <span>إضافة قسم جديد</span>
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
            placeholder="ابحث عن اسم القسم..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-slate-200/80 bg-white py-2.5 pr-11 pl-4 text-xs font-bold text-slate-900 shadow-xs outline-none transition focus:border-slate-950 dark:border-white/10 dark:bg-[#181c28] dark:text-white dark:focus:border-white/30"
          />
        </div>

        <span className="rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
          إجمالي الأقسام: {filteredCategories.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCategories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-[#12151e] dark:hover:border-white/20"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-xl dark:bg-[#181c28]">
                  📁
                </span>
                <span className="rounded-full border border-slate-200/70 bg-slate-50 px-3 py-1 text-[11px] font-bold text-slate-600 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
                  {cat.products_count ?? 0} منتج
                </span>
              </div>

              <h3 className="text-base font-black text-slate-950 dark:text-white">{cat.name}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                {cat.description || "لا يوجد وصف مضاف لهذا القسم."}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-white/10">
              <button
                type="button"
                onClick={() => openEditModal(cat)}
                className="flex-1 rounded-full border border-slate-200 bg-slate-50 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-100 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-200 cursor-pointer"
              >
                ✏️ تعديل
              </button>
              <button
                type="button"
                onClick={() => handleDelete(cat)}
                className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-400 cursor-pointer"
              >
                🗑️ حذف
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12151e]"
          >
            <h2 className="text-lg font-black text-slate-950 dark:text-white">
              {editingCategory ? "تعديل القسم" : "إضافة قسم جديد"}
            </h2>
            <input
              type="text"
              required
              placeholder="اسم القسم"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            />
            <textarea
              rows={3}
              placeholder="وصف القسم (اختياري)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
