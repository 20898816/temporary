"use client";

import "./globals.css";
import { 
  effra_bold, effra_heavy_italic, proxima,
  proxima_bold, proxima_thin
} from "@/lib/client/fonts";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { scanDeviceType } from "@/lib/client/settings";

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
    <html lang="en" className={
      `${effra_bold.variable} ${effra_heavy_italic.variable} ${proxima.variable}
      ${proxima_bold.variable} ${proxima_thin.variable}`
    }>
      <head>
        <meta charSet="utf-8" />
        <title>Illuminate eGallery</title>
        <link rel="stylesheet" href="https://api.mazemap.com/js/v2.2.1/mazemap.min.css"/>
      </head>
      <body className="fixed h-full w-full antialiased">
        <div className="fixed h-full w-full with-navbar">
          <main id="content" ref={contentEl} className="main-content scrollbar-thin bg-neutral-100">
            { children }
          </main>
          { menubars }
        </div>
      </body>
    </html>
  );
}
