import Image from "next/image";
import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";
import { Copy, Eye, EyeOff, Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { bugun, fiyatBicim, tarihAraligi } from "@/lib/bicim";
import { kategoriAdi } from "@/lib/site";
import { turKopyala, yayinDegistir } from "../actions";
import { SilButonu } from "./sil-butonu";

type Props = { searchParams: Promise<{ gorunum?: string; kaydedildi?: string; silindi?: string }> };

export default async function YonetimAnaSayfa({ searchParams }: Props) {
  await yoneticiGerekli();
  const sp = await searchParams;
  const gecmis = sp.gorunum === "gecmis";
  const gun = bugun();
  const turlar = await prisma.tur.findMany({
    where: gecmis
      ? { AND: [{ baslangic: { lt: gun } }, { OR: [{ bitis: null }, { bitis: { lt: gun } }] }] }
      : { OR: [{ baslangic: { gte: gun } }, { bitis: { gte: gun } }] },
    orderBy: { baslangic: gecmis ? "desc" : "asc" },
    take: 300,
  });

  const sekme = (aktif: boolean) =>
    `rounded-lg px-4 py-2 text-[14.5px] font-bold ${aktif ? "bg-white text-metin shadow-sm ring-1 ring-cizgi" : "text-soluk hover:text-metin"}`;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-[26px] font-extrabold text-metin">Turlar</h1>
        <Link href="/yonetim/turlar/yeni" className="ml-auto inline-flex items-center gap-2 rounded-xl bg-petrol px-4 py-2.5 text-[15px] font-bold text-white hover:bg-petrol-orta">
          <Plus className="h-5 w-5" aria-hidden="true" /> Yeni tur
        </Link>
      </div>

      {sp.kaydedildi ? (
        <p role="status" className="rounded-xl bg-[#e7f6ee] px-4 py-3 text-[15px] font-semibold text-basari">
          “{sp.kaydedildi}” kaydedildi. Sitede birkaç saniye içinde güncellenir.
        </p>
      ) : null}
      {sp.silindi ? (
        <p role="status" className="rounded-xl bg-[#e7f6ee] px-4 py-3 text-[15px] font-semibold text-basari">
          Tur silindi.
        </p>
      ) : null}

      <div className="flex gap-1 self-start rounded-xl bg-cizgi/60 p-1">
        <Link href="/yonetim" className={sekme(!gecmis)}>
          Yaklaşan
        </Link>
        <Link href="/yonetim?gorunum=gecmis" className={sekme(gecmis)}>
          Geçmiş
        </Link>
      </div>

      {turlar.length ? (
        <ul className="flex flex-col gap-3">
          {turlar.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-cizgi sm:flex-nowrap">
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-petrol-acik">
                {t.kapakFoto ? <Image src={t.kapakFoto} alt="" fill sizes="96px" className="object-cover" /> : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2">
                  <Link href={`/yonetim/turlar/${t.id}`} className="font-bold text-metin hover:text-turkuaz-koyu">
                    {t.baslik}
                  </Link>
                  {!t.yayinda ? <span className="rounded-md bg-gunes-acik px-2 py-0.5 text-[12px] font-bold text-gunes-koyu">Taslak</span> : null}
                  {t.oneCikan ? <span className="rounded-md bg-petrol-acik px-2 py-0.5 text-[12px] font-bold text-petrol">Öne çıkan</span> : null}
                </p>
                <p className="mt-0.5 text-[14px] text-soluk">
                  {tarihAraligi(t.baslangic, t.bitis)} · {kategoriAdi(t.kategori)} · {t.konum}
                </p>
              </div>
              <p className="rakam shrink-0 text-[16px] font-extrabold text-metin">{fiyatBicim(t.fiyat, t.paraBirimi)}</p>
              <div className="flex shrink-0 items-center gap-1">
                <form action={yayinDegistir}>
                  <input type="hidden" name="id" value={t.id} />
                  <button
                    type="submit"
                    title={t.yayinda ? "Yayından kaldır" : "Yayınla"}
                    aria-label={t.yayinda ? `${t.baslik}: yayından kaldır` : `${t.baslik}: yayınla`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-soluk hover:bg-zemin hover:text-metin"
                  >
                    {t.yayinda ? <Eye className="h-4.5 w-4.5" aria-hidden="true" /> : <EyeOff className="h-4.5 w-4.5" aria-hidden="true" />}
                  </button>
                </form>
                <form action={turKopyala}>
                  <input type="hidden" name="id" value={t.id} />
                  <button type="submit" title="Yeni tarih için kopyala" aria-label={`${t.baslik}: kopyala`} className="grid h-9 w-9 place-items-center rounded-lg text-soluk hover:bg-zemin hover:text-metin">
                    <Copy className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </form>
                <Link href={`/yonetim/turlar/${t.id}`} title="Düzenle" aria-label={`${t.baslik}: düzenle`} className="grid h-9 w-9 place-items-center rounded-lg text-soluk hover:bg-zemin hover:text-metin">
                  <Pencil className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
                <SilButonu id={t.id} baslik={t.baslik} />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-cizgi bg-white px-6 py-14 text-center">
          <p className="text-[17px] font-bold text-metin">{gecmis ? "Geçmiş tur yok" : "Yaklaşan tur yok"}</p>
          {!gecmis ? (
            <Link href="/yonetim/turlar/yeni" className="mt-4 inline-flex rounded-xl bg-petrol px-4 py-2.5 text-[15px] font-bold text-white">
              İlk turu ekleyin
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
