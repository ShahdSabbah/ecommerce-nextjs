"use client";

import { useState, useActionState } from "react";
import { loginAction, registerAction } from "@/app/actions/auth";

export default function AuthForm() {
  const [mode, setMode] = useState("login");
  const [loginState, loginFormAction, loginPending] = useActionState(loginAction, null);
  const [registerState, registerFormAction, registerPending] = useActionState(registerAction, null);

  const isLogin = mode === "login";
  const pending = isLogin ? loginPending : registerPending;
  const error = isLogin ? loginState?.error : registerState?.error;

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
      <div className="mb-6 flex rounded-xl bg-zinc-100 p-1">
        <button
          type="button"
          onClick={() => setMode("login")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer ${
            isLogin ? "bg-white text-zinc-900 shadow-xs" : "text-zinc-600 hover:text-zinc-900"
          }`}
        >
          تسجيل الدخول
        </button>
        <button
          type="button"
          onClick={() => setMode("register")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors cursor-pointer ${
            !isLogin ? "bg-white text-zinc-900 shadow-xs" : "text-zinc-600 hover:text-zinc-900"
          }`}
        >
          حساب جديد
        </button>
      </div>

      <h1 className="text-2xl font-bold text-zinc-900">
        {isLogin ? "أهلاً بعودتك إلى ZAIN" : "إنشاء حساب جديد"}
      </h1>
      <p className="mt-1 text-sm text-zinc-500">
        {isLogin
          ? "سجّل دخولك لمتابعة التسوق وإدارة طلباتك"
          : "أنشئ حسابك في متجر زين خلال ثوانٍ"}
      </p>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form action={isLogin ? loginFormAction : registerFormAction} className="mt-6 flex flex-col gap-4">
        {!isLogin && (
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              الاسم الكامل
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="مثال: سارة أحمد"
              className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
            />
          </div>
        )}

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            البريد الإلكتروني
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="name@example.com"
            className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-zinc-700">
            كلمة المرور
          </label>
          <input
            name="password"
            type="password"
            required
            placeholder="••••••••"
            className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
          />
        </div>

        {!isLogin && (
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700">
              تأكيد كلمة المرور
            </label>
            <input
              name="password_confirmation"
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-2 rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 cursor-pointer"
        >
          {pending ? "جاري التنفيذ..." : isLogin ? "دخول" : "إنشاء الحساب"}
        </button>
      </form>
    </div>
  );
}
