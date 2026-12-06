import Link from "next/link";
import { Logo } from "@/components/logo";

export default function BulunamadiSayfasi() {
  return (
    <main className="grid min-h-[80vh] place-items-center px-5">
      <div className="flex max-w-md flex-col items-center gap-5 text-center">
        <Logo className="h-14 w-auto" />
        <h1 className="text-[30px] font-extrabold text-metin">Aradığınız sayfa bulunamadı</h1>
        <p className="text-[17px] text-soluk">Tur yayından kaldırılmış ya da adres değişmiş olabilir.</p>
        <Link href="/#turlar" className="rounded-lg bg-petrol px-5 py-3 text-[16px] font-bold text-white hover:bg-petrol-orta">
          Yaklaşan turlara göz atın
        </Link>
      </div>
    </main>
  );
}
