"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createUserAction, deleteUserAction, updateUserAction } from "@/app/actions/admin";

const ROLE_CONFIG = {
  "super-admin": {
    label: "مدير عام 👑",
    badge: "bg-slate-950 text-white dark:bg-[#e2e8f0] dark:text-slate-950",
  },
  admin: {
    label: "مسؤول 🛡️",
    badge: "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400",
  },
  "category-manager": {
    label: "مدير التصنيفات 🏷️",
    badge: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400",
  },
  customer: {
    label: "عميل 👤",
    badge: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400",
  },
};

function getRoleKey(u) {
  if (u.is_super_admin) return "super-admin";
  const spatieRole = u.roles?.[0]?.name || u.role;
  if (spatieRole && ROLE_CONFIG[spatieRole]) return spatieRole;
  return "customer";
}

export default function UsersManagerClient({ initialUsers }) {
  const router = useRouter();
  const [users, setUsers] = useState(initialUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const filteredUsers = users.filter((u) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q);
    const roleKey = getRoleKey(u);
    const matchesRole = roleFilter === "all" || roleKey === roleFilter;
    return matchesSearch && matchesRole;
  });

  function openCreateModal() {
    setEditingUser(null);
    setFormData({ name: "", email: "", password: "", role: "customer" });
    setIsModalOpen(true);
  }

  function openEditModal(u) {
    setEditingUser(u);
    setFormData({
      name: u.name || "",
      email: u.email || "",
      password: "",
      role: getRoleKey(u),
    });
    setIsModalOpen(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    const res = editingUser
      ? await updateUserAction(editingUser.id, formData)
      : await createUserAction(formData);
    setIsSubmitting(false);

    if (res.ok) {
      setIsModalOpen(false);
      router.refresh();
    }
  }

  async function handleDelete(u) {
    if (!confirm(`هل أنت متأكد من حذف المستخدم "${u.name}"؟`)) return;
    const res = await deleteUserAction(u.id);
    if (res.ok) {
      setUsers((prev) => prev.filter((item) => item.id !== u.id));
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7 dark:border-white/10 dark:bg-[#12151e]">
        <div>
          <h1 className="text-xl font-black text-slate-950 dark:text-white">المستخدمين 👥</h1>
          <p className="mt-0.5 text-xs text-slate-400">
            إدارة حسابات العملاء والمدراء وتوزيع الأدوار والصلاحيات
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="flex items-center gap-2 self-start rounded-full bg-slate-950 px-6 py-3 text-xs font-black text-white shadow-sm transition hover:bg-slate-800 active:scale-95 sm:self-auto dark:bg-[#e2e8f0] dark:text-slate-950 cursor-pointer"
        >
          <span>➕</span>
          <span>إضافة مستخدم</span>
        </button>
      </div>

      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="relative w-full sm:w-80">
          <span className="absolute top-1/2 right-4 -translate-y-1/2 text-sm text-slate-400">🔍</span>
          <input
            type="text"
            placeholder="ابحث بالاسم أو البريد..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-full border border-slate-200/80 bg-white py-2.5 pr-11 pl-4 text-xs font-bold text-slate-900 shadow-xs outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
          />
        </div>

        <div className="flex w-full items-center gap-2 overflow-x-auto pb-1 text-xs font-bold sm:w-auto">
          {["all", "super-admin", "admin", "category-manager", "customer"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`whitespace-nowrap rounded-full px-4 py-2 transition cursor-pointer ${
                roleFilter === r
                  ? "bg-slate-950 text-white dark:bg-[#e2e8f0] dark:text-slate-950"
                  : "border border-slate-200/80 bg-white text-slate-700 dark:border-white/10 dark:bg-[#181c28] dark:text-slate-300"
              }`}
            >
              {r === "all" ? "الكل" : ROLE_CONFIG[r].label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-[#12151e]">
        <div className="overflow-x-auto">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-slate-200/80 bg-slate-50/80 font-black text-slate-500 uppercase dark:border-white/10 dark:bg-[#0e111a] dark:text-slate-400">
              <tr>
                <th className="px-6 py-4">المستخدم</th>
                <th className="px-6 py-4">البريد الإلكتروني</th>
                <th className="px-6 py-4">الدور</th>
                <th className="px-6 py-4 text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-white/5">
              {filteredUsers.map((u) => {
                const roleKey = getRoleKey(u);
                const roleInfo = ROLE_CONFIG[roleKey];
                return (
                  <tr key={u.id} className="transition hover:bg-slate-50/60 dark:hover:bg-white/5">
                    <td className="px-6 py-4 font-black text-slate-950 dark:text-white">
                      {u.name}
                    </td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-300">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${roleInfo.badge}`}>
                        {roleInfo.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(u)}
                          className="rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-slate-800 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 cursor-pointer"
                        >
                          ✏️ تعديل
                        </button>
                        {!u.is_super_admin && (
                          <button
                            type="button"
                            onClick={() => handleDelete(u)}
                            className="rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-600 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-400 cursor-pointer"
                          >
                            🗑️ حذف
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-[#12151e]"
          >
            <h2 className="text-lg font-black text-slate-950 dark:text-white">
              {editingUser ? "تعديل بيانات المستخدم" : "إضافة مستخدم جديد"}
            </h2>
            <input
              type="text"
              required
              placeholder="الاسم"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            />
            <input
              type="email"
              required
              placeholder="البريد الإلكتروني"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            />
            <input
              type="password"
              required={!editingUser}
              placeholder={editingUser ? "كلمة المرور (اتركها فارغة للإبقاء)" : "كلمة المرور"}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            />
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold outline-none dark:border-white/10 dark:bg-[#181c28] dark:text-white"
            >
              <option value="customer">عميل (Customer)</option>
              <option value="category-manager">مدير التصنيفات</option>
              <option value="admin">مسؤول (Admin)</option>
              <option value="super-admin">مدير عام (Super Admin)</option>
            </select>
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
