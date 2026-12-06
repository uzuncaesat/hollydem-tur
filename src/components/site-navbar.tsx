"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./logo";
import { KATEGORILER, site } from "@/lib/site";

export function SiteNavbar() {
  const yol = usePathname();
  const [acik, setAcik] = useState(false);

  useEffect(() => setAcik(false), [yol]);
  useEffect(() => {
    if (!acik) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setAcik(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [acik]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-[0_1px_0_#dde8e8,0_8px_24px_-18px_rgba(11,61,69,0.35)] backdrop-blur">
      <div className="mx-auto flex h-[76px] max-w-sayfa items-center gap-6 px-5 sm:px-8">
        <Link href="/" aria-label={`${site.ad} ana sayfa`} className="shrink-0">
          <Logo />
        </Link>

        <nav aria-label="Tur kategorileri" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {KATEGORILER.map((k) => (
              <li key={k.kod}>
                <Link
                  href={`/?kategori=${k.slug}#turlar`}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-[15px] font-bold text-metin transition-colors hover:text-turkuaz-koyu"
                >
                  {k.menuAd}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <a
            href={`tel:${site.telefonHref}`}
            className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-petrol px-4 py-2.5 text-[15px] font-bold text-white transition-colors hover:bg-petrol-orta sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-gunes" aria-hidden="true" />
            <span className="rakam">{site.telefon}</span>
          </a>
          <button
            type="button"
            onClick={() => setAcik((a) => !a)}
            aria-expanded={acik}
            aria-controls="mobil-menu"
            aria-label={acik ? "Menüyü kapat" : "Menüyü aç"}
            className="grid h-11 w-11 place-items-center rounded-lg text-petrol hover:bg-zemin lg:hidden"
          >
            {acik ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {acik ? (
          <motion.nav
            id="mobil-menu"
            aria-label="Mobil menü"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-cizgi bg-white lg:hidden"
          >
            <ul className="mx-auto flex max-w-sayfa flex-col px-5 py-3 sm:px-8">
              {KATEGORILER.map((k) => (
                <li key={k.kod}>
                  <Link href={`/?kategori=${k.slug}#turlar`} onClick={() => setAcik(false)} className="block border-b border-cizgi py-3.5 text-[17px] font-semibold text-metin">
                    {k.menuAd}
                  </Link>
                </li>
              ))}
              <li className="pb-2 pt-4">
                <a href={`tel:${site.telefonHref}`} className="block rounded-lg bg-petrol px-4 py-3 text-center text-[16px] font-bold text-white">
                  <span className="rakam">{site.telefon}</span>
                </a>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
