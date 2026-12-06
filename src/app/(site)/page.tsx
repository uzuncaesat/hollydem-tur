import { Suspense } from "react";
import Image from "next/image";
import { Bus, Headset, ShieldCheck, Users, Wallet } from "lucide-react";
import { Logo } from "@/components/logo";
import { TurListesi } from "@/components/tur-listesi";
import { WhatsAppIkon, whatsappLink } from "@/components/whatsapp";
import { site } from "@/lib/site";
import { yaklasanTurlar } from "@/lib/turlar";

// Turlar panelden değişince sayfa hemen yenilenir (revalidatePath); bu süre yalnızca yedek
export const revalidate = 600;

const NEDEN = [
  { ikon: Bus, baslik: "Kendi otobüslerimiz", metin: "Turlarımızı kendi filomuzla, bakımlı ve sigortalı araçlarla yapıyoruz." },
  { ikon: Users, baslik: "Deneyimli rehberler", metin: "Her turda yolculuğun başından sonuna yanınızda olan rehberlerimiz var." },
  { ikon: Wallet, baslik: "Net fiyat", metin: "Fiyata neyin dahil olduğunu her turun sayfasında açıkça yazıyoruz." },
  { ikon: ShieldCheck, baslik: "Belgeli acente", metin: "TÜRSAB belgeli, sigortalı ve yasal güvence altında seyahat." },
];

const ADIMLAR = [
  { baslik: "Turu seçin", metin: "Size uygun turu ve tarihi bulun, programı inceleyin." },
  { baslik: "WhatsApp'tan yazın", metin: "“Rezervasyon Yap” butonu tur bilgisiyle hazır bir mesaj açar." },
  { baslik: "Yerinizi ayırtın", metin: "Ekibimiz kişi sayısını ve kalkış noktasını teyit edip kaydınızı yapar." },
];

export default async function AnaSayfa() {
  const turlar = await yaklasanTurlar();

  return (
    <>
      {/* Açılış */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#eef7f7_100%)]">
        <div aria-hidden="true" className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-gunes/15 blur-3xl" />
        <div aria-hidden="true" className="absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-turkuaz/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-sayfa items-center gap-12 px-5 pb-24 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28">
          <div className="flex flex-col gap-7">
            <p className="text-[13px] font-bold uppercase tracking-[0.1em] text-turkuaz-koyu sm:text-[15px] sm:tracking-[0.14em]">Günübirlik · Konaklamalı · Yurt Dışı</p>
            <h1 className="text-[40px] font-extrabold leading-[1.05] text-metin sm:text-[56px] lg:text-[64px]">
              Türkiye&apos;yi ve dünyayı <span className="text-turkuaz-koyu">bizimle</span> keşfedin
            </h1>
            <p className="max-w-xl text-[18px] leading-relaxed text-soluk">
              Kendi otobüslerimizle, rehber eşliğinde günübirlik geziler, hafta sonu kaçamakları ve yurt dışı turları.
            </p>

            <ul className="grid max-w-xl grid-cols-2 gap-4">
              {site.rakamlar.map((r, i) => (
                <li key={r.metin} className={`flex flex-col gap-1 rounded-2xl p-5 ${i === 0 ? "bg-turkuaz text-white" : "bg-gunes text-petrol-koyu"}`}>
                  <span className="rakam font-baslik text-[32px] font-extrabold leading-none sm:text-[38px]">{r.deger}</span>
                  <span className={`text-[14.5px] font-semibold leading-snug ${i === 0 ? "text-white/90" : "text-petrol-koyu/85"}`}>{r.metin}</span>
                </li>
              ))}
            </ul>

            <p className="max-w-md text-[15px] italic text-soluk">
              Erken rezervasyon fırsatlarını kaçırmamak için{" "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="font-bold not-italic text-turkuaz-koyu underline underline-offset-4">
                Instagram&apos;da bizi takip edin
              </a>
              .
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] lg:mr-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] sm:aspect-[4/5] sm:rounded-[32px] shadow-[0_40px_80px_-36px_rgba(7,42,48,0.65)] ring-[6px] ring-white">
              <Image
                src="/hero/otobus.jpg"
                alt="HollyDem Tur otobüsü sisli bir sabah yolda"
                fill
                priority
                sizes="(min-width:1024px) 460px, 90vw"
                className="object-cover object-[center_74%] sm:object-[center_78%]"
              />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-petrol-koyu/70 to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 font-dar text-[26px] font-bold uppercase leading-tight text-white">
                Yol arkadaşınız <span className="text-gunes">HollyDem Tur</span>
              </p>
            </div>
            <div className="absolute -left-2 -top-5 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(7,42,48,0.55)] sm:-left-14 sm:top-8 sm:px-5 sm:py-4">
              <Logo className="h-10 w-auto sm:h-12" />
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="h-[600px]" />}>
        <TurListesi turlar={turlar} />
      </Suspense>

      {/* Neden biz */}
      <section aria-labelledby="neden-baslik" className="bg-zemin">
        <div className="mx-auto max-w-sayfa px-5 py-20 sm:px-8">
          <h2 id="neden-baslik" className="text-center text-[30px] font-extrabold text-metin sm:text-[38px]">
            Neden HollyDem Tur?
          </h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NEDEN.map(({ ikon: Ikon, baslik, metin }) => (
              <li key={baslik} className="flex flex-col gap-3 rounded-2xl bg-white p-6 ring-1 ring-cizgi">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-petrol-acik text-petrol">
                  <Ikon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="text-[18px] font-bold text-metin">{baslik}</h3>
                <p className="text-[15.5px] leading-relaxed text-soluk">{metin}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Nasıl rezervasyon yapılır */}
      <section aria-labelledby="adim-baslik" className="mx-auto max-w-sayfa px-5 py-20 sm:px-8">
        <h2 id="adim-baslik" className="text-center text-[30px] font-extrabold text-metin sm:text-[38px]">
          Rezervasyon 3 adımda
        </h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {ADIMLAR.map((a, i) => (
            <li key={a.baslik} className="flex gap-4 rounded-2xl border-2 border-cizgi p-6">
              <span className="rakam grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gunes font-baslik text-[20px] font-extrabold text-petrol-koyu">{i + 1}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[18px] font-bold text-metin">{a.baslik}</h3>
                <p className="text-[15.5px] leading-relaxed text-soluk">{a.metin}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Çağrı bandı */}
      <section className="bg-petrol">
        <div className="mx-auto flex max-w-sayfa flex-col items-start gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-[26px] font-extrabold text-white sm:text-[32px]">Grubunuza özel tur mu planlıyorsunuz?</h2>
            <p className="text-[17px] text-white/80">Okul, dernek ve şirket gezileri için rota ve fiyatı birlikte belirleyelim.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink("Merhaba, grubumuz için özel tur planlamak istiyoruz.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1fa855] px-5 py-3.5 text-[16px] font-extrabold text-white transition-colors hover:bg-[#1b9a4d]"
            >
              <WhatsAppIkon className="h-5 w-5" /> WhatsApp&apos;tan yazın
            </a>
            <a href={`tel:${site.telefonHref}`} className="inline-flex items-center gap-2 rounded-lg border-2 border-white/40 px-5 py-3 text-[16px] font-bold text-white hover:bg-white hover:text-petrol">
              <Headset className="h-5 w-5" aria-hidden="true" /> Bizi arayın
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
