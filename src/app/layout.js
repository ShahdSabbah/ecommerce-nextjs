import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import NavbarAuth from "@/components/NavbarAuth";
import StorefrontShell from "@/components/StorefrontShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "ZAIN | متجر زين الإلكتروني",
    template: "%s | ZAIN",
  },
  description: "متجر زين الإلكتروني للتسوق العصري — منتجات أصلية 100% وتوصيل سريع.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<div className="min-h-screen">{children}</div>}>
          <StorefrontShell navbarAuth={<NavbarAuth />}>
            {children}
          </StorefrontShell>
        </Suspense>
      </body>
    </html>
  );
}
