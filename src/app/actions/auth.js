"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiFetch, getAuthToken } from "@/lib/api";

async function setAuthCookie(token) {
  const cookieStore = await cookies();
  cookieStore.set("auth_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function loginAction(prevState, formData) {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return { error: "يرجى إدخال البريد الإلكتروني وكلمة المرور" };
  }

  const res = await apiFetch("/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    return { error: res.message || "بيانات الدخول غير صحيحة" };
  }

  const token = res.data?.token || res.data?.data?.token || res.data?.access_token;
  if (!token) {
    return { error: "لم يتم استلام رمز الدخول من الخادم" };
  }

  await setAuthCookie(token);

  const user = res.data?.user || res.data?.data?.user;
  const isAdmin =
    user?.is_super_admin ||
    user?.role === "admin" ||
    user?.roles?.some((r) => ["admin", "super-admin", "category-manager"].includes(r.name));

  redirect(isAdmin ? "/admin" : "/");
}

export async function registerAction(prevState, formData) {
  const name = formData.get("name")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();
  const password_confirmation = formData.get("password_confirmation")?.toString();

  if (!name || !email || !password) {
    return { error: "يرجى تعبئة جميع الحقول المطلوبة" };
  }

  const res = await apiFetch("/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, password_confirmation }),
  });

  if (!res.ok) {
    return { error: res.message || "تعذر إنشاء الحساب" };
  }

  const token = res.data?.token || res.data?.data?.token || res.data?.access_token;
  if (token) {
    await setAuthCookie(token);
  }

  redirect("/");
}

export async function logoutAction() {
  const token = await getAuthToken();
  if (token) {
    await apiFetch("/logout", { method: "POST", withAuth: true }).catch(() => null);
  }
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  redirect("/login");
}

export async function getCurrentUser() {
  const token = await getAuthToken();
  if (!token) return null;

  const res = await apiFetch("/user", { withAuth: true, cache: "no-store" });
  if (!res.ok) return null;

  return res.data?.user || res.data?.data || res.data || null;
}
