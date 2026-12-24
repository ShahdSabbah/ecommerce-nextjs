"use client";

import { useState } from "react";

const TYPE_LABELS = {
  all: "جميع الوثائق",
  invoice: "فواتير 🧾",
  contract: "عقود 📑",
  receipt: "سندات 💵",
  official: "مستندات رسمية 📜",
};

const TYPE_COLORS = {
  invoice:
    "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40",
  contract:
    "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800/40",
  receipt:
    "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40",
  official:
    "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40",
};

export default function DocumentsManagerClient({ initialDocuments }) {
  const [selectedType, setSelectedType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDoc, setSelectedDoc] = useState(null);

  const filteredDocs = initialDocuments.filter((doc) => {
    const matchesType = selectedType === "all" || doc.type === selectedType;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      !q ||
      doc.title?.toLowerCase().includes(q) ||
      doc.notes?.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
        <div>
          <h1 className="text-xl font-black text-slate-950 dark:text-white">
            الوثائق والملفات 📄
          </h1>
          <p className="mt-0.5 text-xs text-slate-400">
            الأرشيف الإلكتروني الآمن للمستندات والفواتير والعقود الرسمية
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="relative w-full sm:w-80">
          <span className="absolute top-1/2 right-4 -translate-y-1/2 text-sm text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="ابحث بعنوان الوثيقة أو الملاحظات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-slate-200/80 bg-white py-2.5 pr-11 pl-4 text-xs font-bold text-slate-900 shadow-xs outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
          />
        </div>

        <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 text-xs font-bold sm:w-auto">
          {Object.keys(TYPE_LABELS).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedType(key)}
              className={`whitespace-nowrap rounded-full px-4 py-2 transition cursor-pointer ${
                selectedType === key
                  ? "bg-slate-950 font-black text-white shadow-sm dark:bg-[#e2e8f0] dark:text-slate-950"
                  : "border border-slate-200/80 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300"
              }`}
            >
              {TYPE_LABELS[key]}
            </button>
          ))}
        </div>
      </div>

      {filteredDocs.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-400 dark:border-white/15 dark:bg-[#12151e]">
          لا توجد وثائق مطابقة.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-[#12151e] dark:hover:border-white/20"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`rounded-full border px-3 py-1 text-[10px] font-extrabold ${
                      TYPE_COLORS[doc.type] ||
                      "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300"
                    }`}
                  >
                    {TYPE_LABELS[doc.type] || doc.type || "مستند"}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">
                    {doc.file_size || "PDF"}
                  </span>
                </div>

                <h3 className="mb-1.5 text-base font-black leading-snug text-slate-950 dark:text-white">
                  {doc.title || `مستند #${doc.id}`}
                </h3>

                {doc.notes && (
                  <p className="mb-3 rounded-2xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-600 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300">
                    💬 {doc.notes}
                  </p>
                )}

                <div className="flex items-center justify-between pb-2 text-[11px] text-slate-400">
                  <span>👤 بواسطة: {doc.user?.name || doc.user_name || "الإدارة"}</span>
                  <span>📅 {doc.created_at?.slice(0, 10) || "—"}</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-white/10">
                <span className="max-w-[160px] truncate font-mono text-xs text-slate-400">
                  {doc.file_name || `doc-${doc.id}.pdf`}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(doc)}
                  className="rounded-full bg-slate-950 px-4 py-1.5 text-xs font-bold text-white dark:bg-white dark:text-slate-950 cursor-pointer"
                >
                  معاينة التفاصيل
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12151e]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
              <h2 className="text-base font-black text-slate-950 dark:text-white">
                {selectedDoc.title}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="text-sm text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedDoc.notes || "لا توجد ملاحظات إضافية."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
