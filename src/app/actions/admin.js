"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { apiFetch } from "@/lib/api";

export async function createProductAction(data) {
  const res = await apiFetch("/admin/products", {
    method: "POST",
    withAuth: true,
    body: JSON.stringify({
      name: data.name,
      category_id: Number(data.category_id),
      price: Number(data.price),
      stock: Number(data.stock),
      description: data.description || "",
    }),
  });

  if (!res.ok) return { ok: false, message: res.message || "تعذر إضافة المنتج" };
  revalidateTag("products", "max");
  revalidatePath("/admin/products");
  return { ok: true, message: res.data?.message || "تمت إضافة المنتج بنجاح!" };
}

export async function updateProductAction(id, data) {
  const res = await apiFetch(`/admin/products/${id}`, {
    method: "PUT",
    withAuth: true,
    body: JSON.stringify({
      name: data.name,
      category_id: Number(data.category_id),
      price: Number(data.price),
      stock: Number(data.stock),
      description: data.description || "",
    }),
  });

  if (!res.ok) return { ok: false, message: res.message || "تعذر تحديث المنتج" };
  revalidateTag("products", "max");
  revalidateTag(`product-${id}`, "max");
  revalidatePath("/admin/products");
  return { ok: true, message: res.data?.message || "تم تحديث المنتج بنجاح!" };
}

export async function deleteProductAction(id) {
  const res = await apiFetch(`/admin/products/${id}`, {
    method: "DELETE",
    withAuth: true,
  });
  if (!res.ok) return { ok: false, message: res.message || "فشل حذف المنتج" };
  revalidateTag("products", "max");
  revalidateTag(`product-${id}`, "max");
  revalidatePath("/admin/products");
  return { ok: true };
}

export async function createCategoryAction(data) {
  const res = await apiFetch("/admin/categories", {
    method: "POST",
    withAuth: true,
    body: JSON.stringify({ name: data.name, description: data.description || "" }),
  });

  if (!res.ok) return { ok: false, message: res.message || "تعذر إضافة القسم" };
  revalidateTag("categories", "max");
  revalidatePath("/admin/categories");
  return { ok: true, message: res.data?.message || "تم حفظ القسم الجديد بنجاح!" };
}

export async function updateCategoryAction(id, data) {
  const res = await apiFetch(`/admin/categories/${id}`, {
    method: "PUT",
    withAuth: true,
    body: JSON.stringify({ name: data.name, description: data.description || "" }),
  });

  if (!res.ok) return { ok: false, message: res.message || "تعذر تحديث القسم" };
  revalidateTag("categories", "max");
  revalidatePath("/admin/categories");
  return { ok: true, message: res.data?.message || "تم تحديث القسم بنجاح!" };
}

export async function deleteCategoryAction(id) {
  const res = await apiFetch(`/admin/categories/${id}`, {
    method: "DELETE",
    withAuth: true,
  });
  if (!res.ok) return { ok: false, message: res.message || "فشل حذف القسم" };
  revalidateTag("categories", "max");
  revalidatePath("/admin/categories");
  return { ok: true };
}

export async function updateOrderStatusAction(id, status) {
  const res = await apiFetch(`/admin/orders/${id}/status`, {
    method: "PATCH",
    withAuth: true,
    body: JSON.stringify({ status }),
  });
  if (!res.ok) return { ok: false, message: res.message || "فشل تحديث الحالة" };
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
  return { ok: true };
}

export async function createUserAction(data) {
  const res = await apiFetch("/admin/users", {
    method: "POST",
    withAuth: true,
    body: JSON.stringify(data),
  });
  if (!res.ok) return { ok: false, message: res.message || "فشل إنشاء المستخدم" };
  revalidatePath("/admin/users");
  return { ok: true, message: res.data?.message || "تم إنشاء المستخدم بنجاح" };
}

export async function updateUserAction(id, data) {
  const res = await apiFetch(`/admin/users/${id}`, {
    method: "PUT",
    withAuth: true,
    body: JSON.stringify(data),
  });
  if (!res.ok) return { ok: false, message: res.message || "فشل تحديث المستخدم" };
  revalidatePath("/admin/users");
  return { ok: true, message: res.data?.message || "تم تحديث المستخدم بنجاح" };
}

export async function deleteUserAction(id) {
  const res = await apiFetch(`/admin/users/${id}`, {
    method: "DELETE",
    withAuth: true,
  });
  if (!res.ok) return { ok: false, message: res.message || "فشل حذف المستخدم" };
  revalidatePath("/admin/users");
  return { ok: true };
}
