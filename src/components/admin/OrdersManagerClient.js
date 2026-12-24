"use client";

import { useState } from "react";
import { updateOrderStatusAction } from "@/app/actions/admin";

const STATUS_COLORS = {
  pending:
    "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40",
  delivering:
    "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800/40",
  completed:
    "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/40",
  cancelled:
    "bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-rose-400 border-red-200 dark:border-rose-800/40",
};

const STATUS_LABELS = {
  pending: "قيد المراجعة ⏳",
  delivering: "قيد التوصيل 🚚",
  completed: "مكتمل ومسلّم ✅",
  cancelled: "ملغي ❌",
};

export default function OrdersManagerClient({ initialOrders }) {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedOrderForInvoice, setSelectedOrderForInvoice] = useState(null);

  const filteredOrders = orders.filter((o) =>
    selectedStatus === "all" ? true : o.status === selectedStatus
  );

  async function handleStatusChange(orderId, newStatus) {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    await updateOrderStatusAction(orderId, newStatus);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
        <div>
          <h1 className="text-xl font-black text-slate-950 dark:text-white">الطلبات 🛍️</h1>
          <p className="mt-0.5 text-xs text-slate-400">
            متابعة طلبات العملاء، وتحديث الحالات، واستعراض الفواتير
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
          {["all", "pending", "delivering", "completed", "cancelled"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setSelectedStatus(st)}
              className={`whitespace-nowrap rounded-full px-4 py-2 transition cursor-pointer ${
                selectedStatus === st
                  ? "bg-slate-950 font-black text-white shadow-sm dark:bg-[#e2e8f0] dark:text-slate-950"
                  : "border border-slate-200/80 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300 dark:hover:bg-[#202538]"
              }`}
            >
              {st === "all" ? "الكل" : STATUS_LABELS[st]}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-[#12151e]">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-200/80 bg-slate-50/80 font-black text-slate-500 uppercase dark:border-white/10 dark:bg-[#0e111a] dark:text-slate-400">
              <tr>
                <th className="px-6 py-4">رقم الطلب</th>
                <th className="px-6 py-4">العميل والتواصل</th>
                <th className="px-6 py-4">العنوان</th>
                <th className="px-6 py-4">الإجمالي</th>
                <th className="px-6 py-4">الحالة</th>
                <th className="px-6 py-4 text-center">الفاتورة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((ord) => (
                  <tr key={ord.id} className="transition hover:bg-slate-50/60 dark:hover:bg-white/5">
                    <td className="px-6 py-4 font-black text-slate-950 dark:text-white">
                      #{ord.id}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-black text-slate-950 dark:text-white">
                        {ord.customer_name || "عميل"}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {ord.customer_email || ord.customer_phone || "—"}
                      </p>
                    </td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">
                      {ord.address || ord.shipping_address || "غير محدد"}
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-slate-950 dark:text-white">
                      {Number(ord.total_price || 0).toFixed(2)} د.أ
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={ord.status || "pending"}
                        onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold outline-none ${
                          STATUS_COLORS[ord.status] ||
                          "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200"
                        }`}
                      >
                        <option value="pending">⏳ قيد المراجعة</option>
                        <option value="delivering">🚚 قيد التوصيل</option>
                        <option value="completed">✅ مكتمل</option>
                        <option value="cancelled">❌ ملغي</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        type="button"
                        onClick={() => setSelectedOrderForInvoice(ord)}
                        className="rounded-full border border-slate-200/60 bg-slate-100 px-4 py-1.5 text-xs font-bold text-slate-800 transition hover:bg-slate-200 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20 cursor-pointer"
                      >
                        📄 عرض الفاتورة
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-slate-400">
                    لا توجد طلبات مطابقة.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrderForInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12151e]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/10">
              <h2 className="text-lg font-black text-slate-950 dark:text-white">
                فاتورة الطلب #{selectedOrderForInvoice.id}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedOrderForInvoice(null)}
                className="text-sm text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <p>العميل: <strong>{selectedOrderForInvoice.customer_name || "عميل"}</strong></p>
              <p>الحالة: <strong>{selectedOrderForInvoice.status}</strong></p>
              <p>الإجمالي: <strong>{Number(selectedOrderForInvoice.total_price || 0).toFixed(2)} د.أ</strong></p>
            </div>
            {Array.isArray(selectedOrderForInvoice.items) && selectedOrderForInvoice.items.length > 0 && (
              <div className="space-y-2 rounded-2xl bg-slate-50 p-3 dark:bg-[#181c28]">
                {selectedOrderForInvoice.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs">
                    <span>{item.product?.name || `منتج #${item.product_id}`} × {item.quantity}</span>
                    <strong>{item.price} د.أ</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
