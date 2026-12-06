import Link from "next/link";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { TurFoto } from "./tur-foto";
import { fiyatBicim, tarihKisa } from "@/lib/bicim";
import { kategoriAdi } from "@/lib/site";
import type { TurKart } from "@/lib/turlar";

export function TurKarti({ tur, oncelikli = false }: { tur: TurKart; oncelikli?: boolean }) {
  const bas = new Date(tur.baslangic);
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_0_#dde8e8,0_18px_40px_-28px_rgba(7,42,48,0.55)] ring-1 ring-cizgi transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
          <TurFoto src={tur.kapakFoto} konum={tur.konum} alt={tur.baslik} sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" priority={oncelikli} />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[13px] font-bold text-turkuaz-koyu shadow-sm">{kategoriAdi(tur.kategori)}</span>
        {tur.oneCikan ? (
          <span className="absolute right-3 top-3 rounded-full bg-gunes px-3 py-1 text-[13px] font-extrabold text-petrol-koyu shadow-sm">Öne çıkan</span>
        ) : null}
        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-[13.5px] font-bold text-petrol shadow-sm">
          <CalendarDays className="h-4 w-4 text-turkuaz-koyu" aria-hidden="true" />
          {tarihKisa(bas)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-[18px] font-bold leading-snug text-metin">
          <Link href={`/tur/${tur.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {tur.baslik}
          </Link>
        </h3>
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-soluk">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {tur.sure}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-[#d9534f]" aria-hidden="true" />
            {tur.konum}
          </span>
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-cizgi pt-4">
          <p className="flex flex-col leading-tight">
            <span className="text-[12px] font-semibold text-soluk">Kişi başı</span>
            <span className="rakam text-[22px] font-extrabold text-[#c8323a]">{fiyatBicim(tur.fiyat, tur.paraBirimi)}</span>
          </p>
          <span className="rounded-lg bg-petrol px-4 py-2.5 text-[14.5px] font-bold text-white transition-colors group-hover:bg-petrol-orta">Turu İncele</span>
        </div>
      </div>
    </article>
  );
}
