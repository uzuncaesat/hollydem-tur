import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, ChevronRight, Clock, MapPin, Phone, Users, X } from "lucide-react";
import { TurFoto } from "@/components/tur-foto";
import { TurKarti } from "@/components/tur-karti";
import { WhatsAppIkon, whatsappLink } from "@/components/whatsapp";
import { fiyatBicim, gunAdi, tarihAraligi, tarihUzun } from "@/lib/bicim";
import { kategoriAdi, KATEGORILER, site } from "@/lib/site";
import { benzerTurlar, programOku, turBitti, turGetir } from "@/lib/turlar";

export const revalidate = 600;

// Sayfalar ilk ziyarette üretilip önbelleğe alınır
export async function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tur = await turGetir((await params).slug);
  if (!tur) return { title: "Tur bulunamadı" };
  const aciklama = tur.ozet || `${tur.konum} · ${tarihAraligi(tur.baslangic, tur.bitis)} · ${fiyatBicim(tur.fiyat, tur.paraBirimi)}`;
  return {
    title: tur.baslik,
    description: aciklama,
    alternates: { canonical: `/tur/${tur.slug}` },
    openGraph: {
      title: `${tur.baslik} | ${site.ad}`,
      description: aciklama,
      url: `/tur/${tur.slug}`,
      images: tur.kapakFoto ? [{ url: tur.kapakFoto }] : undefined,
    },
  };
}

export default async function TurSayfasi({ params }: Props) {
  const tur = await turGetir((await params).slug);
  if (!tur) notFound();

  const program = programOku(tur.program);
  const bitti = turBitti(tur);
  const benzer = await benzerTurlar(tur);
  const kategori = KATEGORILER.find((k) => k.kod === tur.kategori);
  const tarihMetni = tarihAraligi(tur.baslangic, tur.bitis);
  const mesaj = `Merhaba, "${tur.baslik}" (${tarihMetni}) turu için rezervasyon yaptırmak istiyorum.\nKişi sayısı: \nAd Soyad: `;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tur.baslik,
    description: tur.ozet,
    touristType: kategoriAdi(tur.kategori),
    itinerary: tur.konum,
    provider: { "@type": "TravelAgency", name: site.tamAd, telephone: site.telefonHref, url: site.url },
    offers: {
      "@type": "Offer",
      price: tur.fiyat,
      priceCurrency: tur.paraBirimi,
      availability: bitti ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      validThrough: (tur.bitis ?? tur.baslangic).toISOString().slice(0, 10),
    },
  };

  return (
    <>
      <div className="mx-auto max-w-sayfa px-5 pt-6 sm:px-8">
        <nav aria-label="Konum" className="flex flex-wrap items-center gap-1 text-[14px] text-soluk">
          <Link href="/" className="hover:text-petrol">
            Ana sayfa
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          {kategori ? (
            <>
              <Link href={`/?kategori=${kategori.slug}#turlar`} className="hover:text-petrol">
                {kategori.menuAd}
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </>
          ) : null}
          <span aria-current="page" className="font-semibold text-metin">
            {tur.baslik}
          </span>
        </nav>
      </div>

      <div className="mx-auto max-w-sayfa px-5 pt-5 sm:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[21/9]">
          <TurFoto src={tur.kapakFoto} konum={tur.konum} alt={tur.baslik} sizes="(min-width:1216px) 1152px, 100vw" priority buyuk />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[14px] font-bold text-turkuaz-koyu shadow-sm">{kategoriAdi(tur.kategori)}</span>
        </div>
      </div>

      <div className="mx-auto grid max-w-sayfa gap-10 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1fr_360px]">
        <article className="flex min-w-0 flex-col gap-10">
          <header className="flex flex-col gap-4">
            <h1 className="text-[30px] font-extrabold leading-tight text-metin sm:text-[40px]">{tur.baslik}</h1>
            <ul className="flex flex-wrap gap-2.5 text-[15px] font-semibold text-metin">
              <li className="inline-flex items-center gap-2 rounded-full bg-zemin px-3.5 py-2">
                <MapPin className="h-4 w-4 text-[#d9534f]" aria-hidden="true" /> {tur.konum}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full bg-zemin px-3.5 py-2">
                <Clock className="h-4 w-4 text-turkuaz-koyu" aria-hidden="true" /> {tur.sure}
              </li>
              <li className="inline-flex items-center gap-2 rounded-full bg-zemin px-3.5 py-2">
                <CalendarDays className="h-4 w-4 text-turkuaz-koyu" aria-hidden="true" /> {tarihMetni}
              </li>
            </ul>
            {tur.ozet ? <p className="text-[18px] leading-relaxed text-soluk">{tur.ozet}</p> : null}
          </header>

          {tur.aciklama ? (
            <section aria-labelledby="aciklama" className="flex flex-col gap-3">
              <h2 id="aciklama" className="text-[22px] font-extrabold text-metin">
                Tur Açıklaması
              </h2>
              <div className="flex flex-col gap-3 text-[16.5px] leading-relaxed text-metin/85">
                {tur.aciklama.split(/\n{2,}/).map((p, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ) : null}

          {tur.kalkisYeri || tur.kalkisSaati ? (
            <section aria-labelledby="kalkis" className="rounded-2xl bg-gunes-acik p-5">
              <h2 id="kalkis" className="text-[17px] font-extrabold text-petrol-koyu">
                Kalkış
              </h2>
              <p className="mt-1 text-[16px] text-metin">
                {[tur.kalkisYeri, tur.kalkisSaati ? `saat ${tur.kalkisSaati}` : null].filter(Boolean).join(" · ")}
              </p>
            </section>
          ) : null}

          {tur.dahil.length || tur.haric.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {tur.dahil.length ? (
                <section aria-labelledby="dahil" className="rounded-2xl border-2 border-cizgi p-5">
                  <h2 id="dahil" className="text-[19px] font-extrabold text-metin">
                    Fiyata Dahil Olanlar
                  </h2>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {tur.dahil.map((m) => (
                      <li key={m} className="flex gap-2.5 text-[15.5px] text-metin">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-basari" aria-hidden="true" /> {m}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
              {tur.haric.length ? (
                <section aria-labelledby="haric" className="rounded-2xl border-2 border-cizgi p-5">
                  <h2 id="haric" className="text-[19px] font-extrabold text-metin">
                    Fiyata Dahil Olmayanlar
                  </h2>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {tur.haric.map((m) => (
                      <li key={m} className="flex gap-2.5 text-[15.5px] text-metin">
                        <X className="mt-0.5 h-5 w-5 shrink-0 text-[#c8323a]" aria-hidden="true" /> {m}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          ) : null}

          {program.length ? (
            <section aria-labelledby="program" className="flex flex-col gap-5">
              <h2 id="program" className="text-[22px] font-extrabold text-metin">
                Tur Programı
              </h2>
              <ol className="relative flex flex-col gap-6 border-l-2 border-dashed border-cizgi pl-6">
                {program.map((g, i) => (
                  <li key={i} className="relative flex flex-col gap-2">
                    <span aria-hidden="true" className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-white bg-gunes ring-2 ring-gunes" />
                    <span className="self-start rounded-full bg-[#c8323a] px-3 py-1 text-[13.5px] font-bold text-white">{g.baslik || `${i + 1}. Gün`}</span>
                    <p className="whitespace-pre-line text-[16px] leading-relaxed text-metin/85">{g.metin}</p>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          {tur.galeri.length ? (
            <section aria-labelledby="galeri" className="flex flex-col gap-4">
              <h2 id="galeri" className="text-[22px] font-extrabold text-metin">
                Fotoğraflar
              </h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {tur.galeri.map((url, i) => (
                  <li key={url} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${i + 1}. fotoğrafı büyük aç`}>
                      <Image src={url} alt={`${tur.baslik} – fotoğraf ${i + 1}`} fill sizes="(min-width:1024px) 260px, 50vw" className="object-cover transition-transform hover:scale-105" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>

        <aside aria-label="Fiyat ve rezervasyon" className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-[0_30px_60px_-34px_rgba(7,42,48,0.55)] ring-1 ring-cizgi">
            <p className="flex flex-col">
              <span className="text-[14px] font-semibold text-soluk">Kişi başı</span>
              <span className="rakam text-[36px] font-extrabold leading-tight text-[#c8323a]">{fiyatBicim(tur.fiyat, tur.paraBirimi)}</span>
            </p>
            <dl className="flex flex-col gap-2 border-y border-cizgi py-4 text-[15px]">
              <div className="flex justify-between gap-3">
                <dt className="text-soluk">Tarih</dt>
                <dd className="text-right font-semibold text-metin">
                  {tarihUzun(tur.baslangic)}
                  <span className="block text-[13px] font-normal text-soluk">{gunAdi(tur.baslangic)}</span>
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-soluk">Süre</dt>
                <dd className="font-semibold text-metin">{tur.sure}</dd>
              </div>
              {tur.kontenjan ? (
                <div className="flex justify-between gap-3">
                  <dt className="text-soluk">Kontenjan</dt>
                  <dd className="inline-flex items-center gap-1.5 font-semibold text-metin">
                    <Users className="h-4 w-4" aria-hidden="true" /> {tur.kontenjan} kişi
                  </dd>
                </div>
              ) : null}
            </dl>

            {bitti ? (
              <p className="rounded-xl bg-zemin p-4 text-center text-[15px] font-semibold text-soluk">Bu tur tamamlandı. Yaklaşan turlarımıza göz atın.</p>
            ) : (
              <>
                <a
                  href={whatsappLink(mesaj)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#c8323a] px-5 py-4 text-[17px] font-extrabold text-white transition-colors hover:bg-[#b02a32]"
                >
                  <WhatsAppIkon className="h-5 w-5" /> Rezervasyon Yap
                </a>
                <a
                  href={`tel:${site.telefonHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-cizgi px-5 py-3 text-[16px] font-bold text-petrol hover:border-petrol/40"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" /> <span className="rakam">{site.telefon}</span>
                </a>
                <p className="text-center text-[13px] leading-snug text-soluk">Rezervasyon butonu WhatsApp&apos;ta tur bilgisiyle hazır bir mesaj açar. Yeriniz, ekibimiz onayladığında kesinleşir.</p>
              </>
            )}
          </div>
        </aside>
      </div>

      {benzer.length ? (
        <section aria-labelledby="benzer" className="bg-zemin">
          <div className="mx-auto max-w-sayfa px-5 py-16 sm:px-8">
            <h2 id="benzer" className="mb-8 text-[26px] font-extrabold text-metin sm:text-[32px]">
              Bunlar da ilginizi çekebilir
            </h2>
            <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {benzer.map((t) => (
                <li key={t.slug} className="flex">
                  <TurKarti tur={t} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
