/*
  Firma bilgileri ve sabit metinler. Turlar veritabanında; yönetim panelinden (/yonetim) düzenlenir.

  ÖNEMLİ: Aşağıdaki iletişim bilgileri ve rakamlar ÖRNEKTİR (servis sitesiyle aynı örnek değerler).
  Gerçekleri girilince `ornekIcerik` değerini false yapın; o zamana kadar arama motorları siteyi dizine eklemez.
*/

export const site = {
  ornekIcerik: true,

  ad: "HollyDem Tur",
  tamAd: "HollyDem Tur · Yurt İçi ve Yurt Dışı Turlar",
  unvan: "Demtur Turizm Taşımacılık Ltd. Şti.", // ÖRNEK
  url: "https://tur.demtur.com.tr", // ÖRNEK: alan adı kesinleşince değiştirin
  aciklama:
    "Günübirlik geziler, konaklamalı yurt içi turlar ve yurt dışı turlar. Kendi otobüslerimizle, deneyimli rehberlerle HollyDem Tur'la yola çıkın.",

  sehir: "Kocaeli",
  adres: "Örnek Mah. Servis Cad. No: 1, 41400 Gebze / Kocaeli",
  telefon: "0 (262) 000 00 00",
  telefonHref: "+902620000000",
  whatsapp: "905000000000", // ülke koduyla, boşluksuz
  whatsappGorunen: "0 (500) 000 00 00",
  eposta: "info@demtur.com.tr",
  belgeNo: "TÜRSAB Belge No: 0000",
  instagram: "https://www.instagram.com/hollydem_tur/",

  // Açılıştaki iki rakam kutusu (ÖRNEK)
  rakamlar: [
    { deger: "120+", metin: "Farklı rotada gezi düzenledik" },
    { deger: "25.000+", metin: "Yol arkadaşımızla Türkiye'yi dolaştık" },
  ],
} as const;

export const KATEGORILER = [
  { kod: "GUNUBIRLIK", slug: "gunubirlik", ad: "Günübirlik", menuAd: "Günübirlik Turlar" },
  { kod: "KONAKLAMALI", slug: "konaklamali", ad: "Konaklamalı", menuAd: "Yurt İçi Konaklamalı Turlar" },
  { kod: "YURTDISI", slug: "yurtdisi", ad: "Yurt Dışı", menuAd: "Yurt Dışı Turlar" },
] as const;

export type KategoriKod = (typeof KATEGORILER)[number]["kod"];

export function kategoriAdi(kod: string) {
  return KATEGORILER.find((k) => k.kod === kod)?.ad ?? kod;
}

export const PARA_BIRIMLERI = ["TRY", "EUR", "USD"] as const;
