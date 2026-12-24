"use client";

import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

export default function StorefrontShell({ navbarAuth, children }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <>
      <header className="sticky top-0 z-50 px-4 pt-3 pb-2 transition-all">
        <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-3 rounded-3xl border border-slate-200/90 bg-white/85 px-4 shadow-sm shadow-slate-200/40 backdrop-blur-xl transition-colors duration-300 sm:px-6 dark:border-white/10 dark:bg-[#12151e]/90 dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <Image
              src="/favicon.svg"
              alt="ZAIN"
              width={36}
              height={36}
              className="h-9 w-9 rounded-2xl shadow-sm shadow-slate-950/20 transition-transform duration-200 group-hover:scale-105"
            />
            <div className="flex items-center gap-2">
              <span className="text-xl font-black leading-none tracking-tight text-slate-950 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                ZAIN
              </span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-xs shadow-emerald-500/60" />
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <div className="hidden h-5 w-[1px] bg-slate-200 sm:block dark:bg-white/10" />
            <Suspense
              fallback={
                <div className="h-10 w-32 animate-pulse rounded-full bg-slate-200/70 dark:bg-white/10" />
              }
            >
              {navbarAuth}
            </Suspense>
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 pb-12">
        {children}
      </main>

      <footer className="border-t border-slate-200/70 bg-white/60 py-6 text-center text-xs font-medium text-slate-500 backdrop-blur-md dark:border-white/10 dark:bg-[#12151e]/60 dark:text-slate-400">
        © 2026 ZAIN Store — All rights reserved
      </footer>
    </>
  );
}
