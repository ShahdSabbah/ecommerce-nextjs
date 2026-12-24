"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";

export default function NavbarProfileMenu({ user, isAdmin }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="flex h-10 items-center gap-2 rounded-full border border-slate-200/90 bg-[#f1f5f9] ps-1.5 pe-3 shadow-2xs transition hover:bg-[#e2e8f0] active:scale-95 dark:border-white/10 dark:bg-[#181c28] dark:hover:bg-[#202538] cursor-pointer"
        title={user.name}
      >
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white dark:bg-[#e2e8f0] dark:text-slate-950">
          {user.name ? user.name.charAt(0).toUpperCase() : "👤"}
        </div>
        <span className="hidden max-w-[100px] truncate text-xs font-bold text-slate-900 sm:inline dark:text-white">
          {user.name}
        </span>
        <svg
          className={`h-3 w-3 text-slate-400 transition-transform duration-200 ${
            isDropdownOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isDropdownOpen && (
        <div className="absolute top-full left-0 z-50 mt-2.5 w-52 rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#141824] dark:shadow-[0_15px_35px_rgba(0,0,0,0.6)]">
          <div className="mb-1 border-b border-slate-100 px-3 py-2 dark:border-white/10">
            <p className="truncate text-xs font-black text-slate-950 dark:text-white">
              {user.name}
            </p>
            <p className="truncate text-[10px] text-slate-400">{user.email}</p>
          </div>

          <Link
            href="/profile"
            onClick={() => setIsDropdownOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <span>👤</span>
            <span>حسابي</span>
          </Link>

          <Link
            href="/profile?tab=orders"
            onClick={() => setIsDropdownOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <span>📦</span>
            <span>طلباتي</span>
          </Link>

          <Link
            href="/profile?tab=favorites"
            onClick={() => setIsDropdownOpen(false)}
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <span>❤️</span>
            <span>قائمة المفضلة</span>
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setIsDropdownOpen(false)}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-bold text-indigo-600 transition hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/40"
            >
              <span>⚡</span>
              <span>لوحة التحكم</span>
            </Link>
          )}

          <div className="my-1 border-t border-slate-100 dark:border-white/10" />

          <form action={logoutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-start text-xs font-bold text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40 cursor-pointer"
            >
              <span>🚪</span>
              <span>تسجيل الخروج</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
