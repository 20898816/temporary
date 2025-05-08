"use client";

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { scanDeviceType } from "@/lib/client/settings";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

//export const metadata: Metadata = {
//  title: "Illuminate eGallery",
//  description: "Provided by the joined effort of TL Robertson Library and John Curtin Gallery",
//};

export default function RootLayout({
  children, menubars
}: Readonly<{
  children: React.ReactNode; menubars: React.ReactNode;
}>) {
  const contentEl = useRef<HTMLElement | null>(null);'const pathname = usePathname();'
  const pathname = usePathname();
  useEffect(() => contentEl.current?.scrollTo(0, 0), [pathname]);
  useEffect(() => { scanDeviceType(); }, []);
  return (
    <html lang="en">
      <body className={`fixed h-full w-full max-w-[100vw] ${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="fixed h-full w-full navbar">
          <main id="content" ref={contentEl} className="nav_main scrollbar-thin bg-transparent">
            { children }
          </main>
        </div>
        { menubars }
      </body>
    </html>
  );
}
