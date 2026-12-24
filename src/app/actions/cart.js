"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { apiFetch, getAuthToken } from "@/lib/api";

export async function addToCartAction(productId, quantity = 1) {
  const token = await getAuthToken();
  if (!token) {
    return { ok: false, requiresAuth: true, message: "يرجى تسجيل الدخول أولاً" };
  }

  const res = await apiFetch("/cart", {
    method: "POST",
    withAuth: true,
    body: JSON.stringify({ product_id: productId, quantity }),
  });

  if (!res.ok) {
    return { ok: false, message: res.message || "تعذر إضافة المنتج للسلة" };
  }

  revalidatePath("/cart");
  return { ok: true, message: "تمت إضافة المنتج إلى السلة" };
}

export async function updateCartItemAction(cartItemId, quantity) {
  const res = await apiFetch(`/cart/${cartItemId}`, {
    method: "PUT",
    withAuth: true,
    body: JSON.stringify({ quantity }),
  });

  if (!res.ok) {
    return { ok: false, message: res.message || "تعذر تحديث الكمية" };
  }

  revalidatePath("/cart");
  return { ok: true };
}

export async function removeCartItemAction(cartItemId) {
  const res = await apiFetch(`/cart/${cartItemId}`, {
    method: "DELETE",
    withAuth: true,
  });

  if (!res.ok) {
    return { ok: false, message: res.message || "تعذر حذف المنتج" };
  }

  revalidatePath("/cart");
  return { ok: true };
}

export async function clearCartAction() {
  await apiFetch("/cart", { method: "DELETE", withAuth: true });
  revalidatePath("/cart");
}

export async function placeOrderAction(prevState, formData) {
  const shipping_address = formData.get("shipping_address")?.toString().trim();
  const phone = formData.get("phone")?.toString().trim();
  const notes = formData.get("notes")?.toString().trim() || "";

  if (!shipping_address || !phone) {
    return { error: "يرجى إدخال عنوان التوصيل ورقم الهاتف" };
  }

  const res = await apiFetch("/orders", {
    method: "POST",
    withAuth: true,
    body: JSON.stringify({ shipping_address, phone, notes }),
  });

  if (!res.ok) {
    return { error: res.message || "تعذر إتمام الطلب، تأكد من وجود منتجات في السلة" };
  }

  revalidatePath("/cart");
  revalidatePath("/profile");
  redirect("/profile?ordered=1");
}
