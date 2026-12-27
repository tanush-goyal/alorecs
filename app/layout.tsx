import "@fontsource-variable/gabarito";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: site.title,
  description: site.description,
  openGraph: { title: site.title, description: site.description, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
  robots: process.env.NEXT_PUBLIC_LIVE === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#bfe6f0" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{".answer{grid-template-rows:1fr!important;visibility:visible!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
