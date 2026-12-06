import type { Metadata, Viewport } from "next";
import { Archivo, Barlow_Condensed, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const govde = Manrope({ variable: "--nf-govde", subsets: ["latin", "latin-ext"], display: "swap" });
const dar = Barlow_Condensed({ variable: "--nf-dar", subsets: ["latin", "latin-ext"], weight: ["600", "700"], display: "swap" });
const baslik = Archivo({ variable: "--nf-baslik", subsets: ["latin", "latin-ext"], weight: ["700", "800"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.ad} | Günübirlik, Konaklamalı ve Yurt Dışı Turlar`, template: `%s | ${site.ad}` },
  description: site.aciklama,
  applicationName: site.ad,
  openGraph: { type: "website", locale: "tr_TR", siteName: site.tamAd },
  twitter: { card: "summary_large_image" },
  // Örnek içerik varken arama motorları siteyi dizine eklemesin
  robots: site.ornekIcerik ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0b3d45" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${govde.variable} ${baslik.variable} ${dar.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
