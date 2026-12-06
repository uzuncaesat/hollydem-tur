"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SearchX } from "lucide-react";
import { TurKarti } from "./tur-karti";
import { KATEGORILER } from "@/lib/site";
import type { TurKart } from "@/lib/turlar";

type Siralama = "tarih" | "fiyat-artan" | "fiyat-azalan";

const kucuk = (s: string) => s.toLocaleLowerCase("tr-TR");

export function TurListesi({ turlar }: { turlar: TurKart[] }) {
  const parametreler = useSearchParams();
  const router = useRouter();
  const yol = usePathname();
  const kategoriSlug = parametreler.get("kategori") ?? "";
  const kategori = KATEGORILER.find((k) => k.slug === kategoriSlug)?.kod ?? "";

  const [arama, setArama] = useState("");
  const [siralama, setSiralama] = useState<Siralama>("tarih");

  // Menüden kategori seçilince listeye kaydır
  useEffect(() => {
    if (kategoriSlug && window.location.hash === "#turlar") {
      document.getElementById("turlar")?.scrollIntoView({ behavior: "smooth" });
    }
  }, [kategoriSlug]);

  function kategoriSec(slug: string) {
    const p = new URLSearchParams(parametreler.toString());
    if (slug) p.set("kategori", slug);
    else p.delete("kategori");
    const q = p.toString();
    router.replace(`${yol}${q ? `?${q}` : ""}`, { scroll: false });
  }

  const sonuc = useMemo(() => {
    const a = kucuk(arama.trim());
    const liste = turlar.filter(
      (t) => (!kategori || t.kategori === kategori) && (!a || kucuk(`${t.baslik} ${t.konum}`).includes(a)),
    );
    if (siralama === "tarih") return liste;
    // Döviz fiyatlı turlar fiyat sıralamasında kendi aralarında, TL turlarından sonra gelir
    return [...liste].sort((x, y) => {
      if (x.paraBirimi !== y.paraBirimi) return x.paraBirimi === "TRY" ? -1 : y.paraBirimi === "TRY" ? 1 : x.paraBirimi.localeCompare(y.paraBirimi);
      return siralama === "fiyat-artan" ? x.fiyat - y.fiyat : y.fiyat - x.fiyat;
    });
  }, [turlar, kategori, arama, siralama]);

  const hap = (secili: boolean) =>
    `rounded-full border-2 px-4 py-2 text-[14.5px] font-bold transition-colors ${
      secili ? "border-[#c8323a] bg-[#c8323a] text-white" : "border-cizgi bg-white text-metin hover:border-petrol/40"
    }`;

  return (
    <>
      <div className="relative z-10 mx-auto -mt-12 max-w-sayfa px-5 sm:px-8">
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-[0_30px_60px_-30px_rgba(7,42,48,0.5)] ring-1 ring-cizgi sm:p-5 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Tur ara</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-soluk" aria-hidden="true" />
            <input
              type="search"
              value={arama}
              onChange={(e) => setArama(e.target.value)}
              placeholder="Nereye gitmek istersiniz? (ör. Kapadokya)"
              className="h-12 w-full rounded-xl border-2 border-cizgi bg-zemin pl-12 pr-4 text-[16px] outline-none transition-colors placeholder:text-soluk focus:border-turkuaz focus:bg-white"
            />
          </label>
          <div role="group" aria-label="Kategori" className="flex flex-wrap gap-2">
            <button type="button" aria-pressed={!kategori} onClick={() => kategoriSec("")} className={hap(!kategori)}>
              Tümü
            </button>
            {KATEGORILER.map((k) => (
              <button key={k.kod} type="button" aria-pressed={kategori === k.kod} onClick={() => kategoriSec(k.slug)} className={hap(kategori === k.kod)}>
                {k.ad}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-[14.5px] font-semibold text-soluk">
            Sırala
            <select
              value={siralama}
              onChange={(e) => setSiralama(e.target.value as Siralama)}
              className="h-11 rounded-xl border-2 border-cizgi bg-white px-3 font-bold text-metin outline-none focus:border-turkuaz"
            >
              <option value="tarih">Tarihe göre</option>
              <option value="fiyat-artan">Fiyat: düşükten yükseğe</option>
              <option value="fiyat-azalan">Fiyat: yüksekten düşüğe</option>
            </select>
          </label>
        </div>
      </div>

      <section id="turlar" aria-labelledby="turlar-baslik" className="mx-auto max-w-sayfa scroll-mt-28 px-5 pb-20 pt-16 sm:px-8 sm:pt-20">
        <div className="mb-10 text-center">
          <h2 id="turlar-baslik" className="text-[32px] font-extrabold text-metin sm:text-[40px]">
            {kategori ? KATEGORILER.find((k) => k.kod === kategori)!.menuAd : "Yaklaşan Turlar"}
          </h2>
          <p className="mt-2 text-[17px] text-soluk" aria-live="polite">
            {sonuc.length ? `${sonuc.length} tur sizi bekliyor` : "Keşfetmeye hazır mısınız?"}
          </p>
        </div>

        {sonuc.length ? (
          <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {sonuc.map((t, i) => (
              <li key={t.slug} className="flex">
                <TurKarti tur={t} oncelikli={i < 3} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-cizgi px-6 py-14 text-center">
            <SearchX className="h-10 w-10 text-soluk" aria-hidden="true" />
            <p className="text-[17px] font-bold text-metin">Aradığınız kriterde tur bulunamadı</p>
            <p className="text-[15px] text-soluk">Farklı bir kategori seçin ya da aramayı temizleyin. Yeni turlar için Instagram hesabımızı takip edebilirsiniz.</p>
            {arama || kategori ? (
              <button
                type="button"
                onClick={() => {
                  setArama("");
                  kategoriSec("");
                }}
                className="mt-2 rounded-lg bg-petrol px-4 py-2.5 text-[15px] font-bold text-white"
              >
                Filtreleri temizle
              </button>
            ) : null}
          </div>
        )}
      </section>
    </>
  );
}
