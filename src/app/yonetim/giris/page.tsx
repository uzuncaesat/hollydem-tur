import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { oturumOku } from "@/lib/oturum";
import { GirisFormu } from "./giris-formu";

export const metadata: Metadata = { title: "Yönetim Girişi", robots: { index: false, follow: false } };

export default async function GirisSayfasi() {
  if (await oturumOku()) redirect("/yonetim");
  return (
    <main className="grid min-h-screen place-items-center bg-[linear-gradient(160deg,#eef7f7_0%,#ffffff_60%)] px-5">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-[0_30px_60px_-30px_rgba(7,42,48,0.5)] ring-1 ring-cizgi">
        <Logo className="mx-auto h-12 w-auto" />
        <h1 className="mt-6 text-center text-[22px] font-extrabold text-metin">Tur Yönetimi</h1>
        <p className="mt-1 text-center text-[14.5px] text-soluk">Turları eklemek ve düzenlemek için giriş yapın.</p>
        <GirisFormu />
      </div>
    </main>
  );
}
