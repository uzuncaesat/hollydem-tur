import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { Logo } from "@/components/logo";
import { yoneticiGerekli } from "@/lib/oturum";
import { cikisYap } from "../actions";

export const metadata: Metadata = { title: "Tur Yönetimi", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const y = await yoneticiGerekli();
  return (
    <div className="min-h-screen bg-zemin">
      <header className="border-b border-cizgi bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5">
          <Link href="/yonetim" className="flex items-center gap-3">
            <Logo className="h-9 w-auto" />
            <span className="hidden rounded-md bg-petrol-acik px-2 py-0.5 text-[12.5px] font-bold text-petrol sm:inline">Yönetim</span>
          </Link>
          <nav className="ml-auto flex items-center gap-1 text-[14.5px] font-semibold">
            <Link href="/" target="_blank" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-soluk hover:bg-zemin hover:text-metin">
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">Siteyi aç</span>
            </Link>
            <span className="hidden px-2 text-soluk md:inline">{y.ad}</span>
            <form action={cikisYap}>
              <button type="submit" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-soluk hover:bg-zemin hover:text-metin">
                <LogOut className="h-4 w-4" aria-hidden="true" /> Çıkış
              </button>
            </form>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-8">{children}</div>
    </div>
  );
}
