import Link from "next/link";
import { yoneticiGerekli } from "@/lib/oturum";
import { ChevronLeft } from "lucide-react";
import { TurFormu } from "../../tur-formu";
import { tarihiGune, bugun } from "@/lib/bicim";

export default async function YeniTur() {
  await yoneticiGerekli();
  return (
    <div className="flex flex-col gap-6">
      <Link href="/yonetim" className="inline-flex items-center gap-1 self-start text-[14.5px] font-semibold text-soluk hover:text-metin">
        <ChevronLeft className="h-4 w-4" aria-hidden="true" /> Turlar
      </Link>
      <h1 className="text-[26px] font-extrabold text-metin">Yeni tur</h1>
      <TurFormu
        tur={{
          baslik: "",
          kategori: "GUNUBIRLIK",
          konum: "",
          sure: "Günübirlik",
          baslangic: tarihiGune(bugun()),
          bitis: "",
          fiyat: "",
          paraBirimi: "TRY",
          kontenjan: 46,
          kalkisYeri: "",
          kalkisSaati: "",
          ozet: "",
          aciklama: "",
          dahil: "",
          haric: "",
          program: [],
          yayinda: true,
          oneCikan: false,
          kapakFoto: null,
          galeri: [],
        }}
      />
    </div>
  );
}
