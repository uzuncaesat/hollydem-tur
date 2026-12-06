import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";
import { notFound } from "next/navigation";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { TurFormu } from "../../tur-formu";
import { prisma } from "@/lib/prisma";
import { tarihiGune } from "@/lib/bicim";
import { programOku } from "@/lib/turlar";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ kopya?: string }> };

export default async function TurDuzenle({ params, searchParams }: Props) {
  await yoneticiGerekli();
  const { id } = await params;
  const { kopya } = await searchParams;
  const t = await prisma.tur.findUnique({ where: { id } });
  if (!t) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link href="/yonetim" className="inline-flex items-center gap-1 self-start text-[14.5px] font-semibold text-soluk hover:text-metin">
        <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Turlar
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-[26px] font-extrabold text-metin">Turu düzenle</h1>
        {t.yayinda ? (
          <Link href={`/tur/${t.slug}`} target="_blank" className="ml-auto inline-flex items-center gap-1.5 text-[14.5px] font-bold text-turkuaz-koyu hover:underline">
            Sitede gör <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      {kopya ? (
        <p role="status" className="rounded-xl bg-gunes-acik px-4 py-3 text-[15px] font-semibold text-gunes-koyu">
          Tur kopyalandı ve taslak olarak kaydedildi. Adını ve tarihini değiştirip “Sitede yayınla”yı işaretleyerek kaydedin.
        </p>
      ) : null}
      <TurFormu
        tur={{
          id: t.id,
          baslik: t.baslik,
          kategori: t.kategori,
          konum: t.konum,
          sure: t.sure,
          baslangic: tarihiGune(t.baslangic),
          bitis: tarihiGune(t.bitis),
          fiyat: t.fiyat,
          paraBirimi: t.paraBirimi,
          kontenjan: t.kontenjan ?? "",
          kalkisYeri: t.kalkisYeri ?? "",
          kalkisSaati: t.kalkisSaati ?? "",
          ozet: t.ozet,
          aciklama: t.aciklama,
          dahil: t.dahil.join("\n"),
          haric: t.haric.join("\n"),
          program: programOku(t.program),
          yayinda: t.yayinda,
          oneCikan: t.oneCikan,
          kapakFoto: t.kapakFoto,
          galeri: t.galeri,
        }}
      />
    </div>
  );
}
