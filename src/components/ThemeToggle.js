"use client";

import { useEffect, useSyncExternalStore } from "react";

function subscribeTheme(callback) {
  window.addEventListener("zain-theme-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("zain-theme-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot() {
  try {
    return localStorage.getItem("zain_theme") === "dark";
  } catch {
    return false;
  }
}

export default function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggle = () => {
    const next = !dark;
    localStorage.setItem("zain_theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
    window.dispatchEvent(new Event("zain-theme-updated"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="تبديل المظهر"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/90 bg-[#f1f5f9] text-sm shadow-2xs transition hover:bg-[#e2e8f0] active:scale-95 dark:border-white/10 dark:bg-[#181c28] dark:hover:bg-[#202538] cursor-pointer"
      title={dark ? "الوضع النهاري" : "الوضع الليلي"}
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
