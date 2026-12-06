/*
  Örnek tur fotoğrafları public/ornek/ altında; Unsplash lisanslı (ticari kullanım serbest, atıf gerekmez).
  Kaynak: unsplash.com/photos/ grjpwLR2uF8 (Safranbolu), RYq1AnXkPxY (Uludağ), AMNuwxJktfk (Abant), xyyEpjHNe18 (Eskişehir),
  Os2AlMKA9aY (Kapadokya), jFdBhbF66wc (Batum), JlX0Jc8BRb8 (Selanik), IDk9l8MwBps (Kuzguncuk)

  ÖRNEK turlar: site boş görünmesin diye. Veritabanında hiç tur yoksa ekler.
  Gerçek turlar panelden girilince bunları panelden silin.
    npx tsx --env-file=.env prisma/seed.ts
*/
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const g = (s: string) => new Date(`${s}T00:00:00.000Z`);

const DAHIL_GUNUBIRLIK = ["Otobüsle gidiş-dönüş ulaşım", "Profesyonel rehberlik hizmeti", "Seyahat sigortası", "Yol boyu ikram"];
const HARIC_GUNUBIRLIK = ["Yemekler", "Müze ve ören yeri girişleri", "Kişisel harcamalar"];

const ornekler = [
  {
    slug: "safranbolu-amasra-gezisi-2026-12-20",
    kapakFoto: "/ornek/safranbolu.jpg",
    baslik: "Safranbolu ve Amasra Gezisi",
    kategori: "GUNUBIRLIK",
    konum: "Safranbolu, Amasra",
    sure: "Günübirlik",
    baslangic: g("2026-12-20"),
    fiyat: 2200,
    kalkisYeri: "Gebze Center önü",
    kalkisSaati: "05:30",
    ozet: "Osmanlı konaklarıyla Safranbolu ve Batı Karadeniz'in incisi Amasra bir günde.",
    aciklama:
      "Sabah erken saatte yola çıkıyor, kahvaltı molasının ardından Safranbolu'ya ulaşıyoruz. Tarihi çarşıyı ve konakları gezdikten sonra Amasra'ya geçip limanlarda serbest zaman veriyoruz.\n\nAkşam saatlerinde dönüş yolculuğuna başlıyoruz.",
    program: [
      {
        baslik: "1. Gün",
        metin:
          "Safranbolu: Hıdırlık Tepesi, tarihi konaklar, Cinci Hanı, Arasta Çarşısı.\nAmasra: Kemere Köprüsü, Çekiciler Çarşısı, Büyük ve Küçük Liman, sahil.",
      },
    ],
  },
  {
    slug: "bursa-uludag-turu-2026-12-26",
    kapakFoto: "/ornek/uludag.jpg",
    baslik: "Bursa Uludağ Kar Turu",
    kategori: "GUNUBIRLIK",
    konum: "Uludağ, Bursa",
    sure: "Günübirlik",
    baslangic: g("2026-12-26"),
    fiyat: 1850,
    kalkisYeri: "İzmit Otogar",
    kalkisSaati: "06:00",
    ozet: "Uludağ'da karın tadını çıkarın, dönüşte Bursa'da İskender molası verin.",
    aciklama: "Uludağ oteller bölgesinde serbest zaman: kayak, kızak ya da sadece kar keyfi. Dönüşte Bursa merkezde kısa bir mola.",
    program: [{ baslik: "1. Gün", metin: "Uludağ oteller bölgesi serbest zaman, dönüşte Bursa Koza Han ve Ulu Camii." }],
  },
  {
    slug: "bolu-abant-golcuk-turu-2026-12-27",
    kapakFoto: "/ornek/abant.jpg",
    baslik: "Bolu Abant ve Gölcük Turu",
    kategori: "GUNUBIRLIK",
    konum: "Abant, Bolu",
    sure: "Günübirlik",
    baslangic: g("2026-12-27"),
    fiyat: 1500,
    kalkisYeri: "Gebze Center önü",
    kalkisSaati: "07:00",
    ozet: "Abant Gölü çevresinde yürüyüş ve Gölcük Tabiat Parkı'nda doğa molası.",
    aciklama: "Abant Gölü çevresinde yürüyüş ve fotoğraf molası, ardından Gölcük Tabiat Parkı.",
    program: [{ baslik: "1. Gün", metin: "Abant Gölü yürüyüş parkuru, Gölcük Tabiat Parkı, Bolu merkezde serbest zaman." }],
  },
  {
    slug: "eskisehir-sira-gecesi-turu-2027-01-09",
    kapakFoto: "/ornek/eskisehir.jpg",
    baslik: "Sıra Geceli Eskişehir Turu",
    kategori: "KONAKLAMALI",
    konum: "Eskişehir",
    sure: "1 Gece 2 Gün",
    baslangic: g("2027-01-09"),
    bitis: g("2027-01-10"),
    fiyat: 4200,
    kalkisYeri: "İzmit Otogar",
    kalkisSaati: "07:00",
    ozet: "Odunpazarı evleri, Porsuk'ta gondol ve geleneksel sıra gecesi bir arada.",
    aciklama: "Eskişehir'in renkli sokaklarını geziyor, akşam geleneksel sıra gecesine katılıyoruz. Konaklama 4 yıldızlı otelde.",
    dahil: ["Ulaşım", "1 gece otel konaklaması (oda kahvaltı)", "Sıra gecesi yemeği", "Rehberlik"],
    haric: ["Öğle yemekleri", "Müze girişleri", "Gondol ücreti"],
    program: [
      { baslik: "1. Gün", metin: "Odunpazarı evleri, Kurşunlu Külliyesi, Porsuk Çayı. Akşam sıra gecesi." },
      { baslik: "2. Gün", metin: "Otelde kahvaltı, Sazova Parkı, Masal Şatosu. Öğleden sonra dönüş." },
    ],
  },
  {
    slug: "kapadokya-yilbasi-turu-2026-12-30",
    kapakFoto: "/ornek/kapadokya.jpg",
    baslik: "Yılbaşı Özel Kapadokya Turu",
    kategori: "KONAKLAMALI",
    konum: "Kapadokya, Nevşehir",
    sure: "2 Gece 3 Gün",
    baslangic: g("2026-12-30"),
    bitis: g("2027-01-01"),
    fiyat: 6500,
    kalkisYeri: "Gebze Center önü",
    kalkisSaati: "22:00",
    ozet: "Yeni yıla peribacalarının arasında, balonların altında girin.",
    aciklama: "Göreme, Uçhisar, Avanos ve Ürgüp'ü kapsayan, yılbaşı gecesi özel programlı tur.",
    dahil: ["Ulaşım", "2 gece mağara otel konaklaması", "Yılbaşı gala yemeği", "Rehberlik"],
    haric: ["Balon turu", "Ören yeri girişleri"],
    program: [
      { baslik: "1. Gün", metin: "Sabah Kapadokya'ya varış. Göreme Açık Hava Müzesi, Uçhisar Kalesi, Paşabağları." },
      { baslik: "2. Gün", metin: "İsteğe bağlı balon turu. Avanos çömlek atölyesi, Derinkuyu yeraltı şehri. Akşam yılbaşı gala yemeği." },
      { baslik: "3. Gün", metin: "Ürgüp ve Üç Güzeller. Öğleden sonra dönüş." },
    ],
  },
  {
    slug: "batum-turu-2027-02-12",
    kapakFoto: "/ornek/batum.jpg",
    baslik: "Karadeniz ve Batum Turu",
    kategori: "YURTDISI",
    konum: "Batum, Gürcistan",
    sure: "3 Gece 4 Gün",
    baslangic: g("2027-02-12"),
    bitis: g("2027-02-15"),
    fiyat: 289,
    paraBirimi: "EUR",
    kalkisYeri: "Gebze Center önü",
    kalkisSaati: "20:00",
    ozet: "Karadeniz sahil yolundan Batum'a; yolda Uzungöl ve Rize molası.",
    aciklama: "Pasaportsuz, yeni tip kimlik kartıyla gidilebilen Batum'da iki gece konaklama.",
    dahil: ["Ulaşım", "3 gece otel konaklaması (oda kahvaltı)", "Rehberlik"],
    haric: ["Akşam yemekleri", "Gürcistan giriş işlemleri ücretleri"],
    program: [
      { baslik: "1. Gün", metin: "Gece yolculuğu, sabah Trabzon. Uzungöl ve Rize çay bahçeleri." },
      { baslik: "2. Gün", metin: "Sarp Sınır Kapısı'ndan Batum'a geçiş. Batum Bulvarı, Ali ve Nino heykeli, Avrupa Meydanı." },
      { baslik: "3. Gün", metin: "Batum Botanik Bahçesi, Gonio Kalesi, serbest zaman." },
      { baslik: "4. Gün", metin: "Kahvaltı sonrası dönüş." },
    ],
  },
  {
    slug: "selanik-kavala-turu-2027-03-05",
    kapakFoto: "/ornek/selanik.jpg",
    baslik: "Selanik ve Kavala Turu",
    kategori: "YURTDISI",
    konum: "Selanik, Kavala",
    sure: "2 Gece 3 Gün",
    baslangic: g("2027-03-05"),
    bitis: g("2027-03-07"),
    fiyat: 249,
    paraBirimi: "EUR",
    kalkisYeri: "Gebze Center önü",
    kalkisSaati: "23:00",
    ozet: "Atatürk'ün doğduğu ev, Beyaz Kule ve Kavala'nın su kemerleri.",
    aciklama: "Yunanistan'ın kuzeyinde, tarih ve deniz kenarı lezzetleriyle dolu bir hafta sonu.",
    dahil: ["Ulaşım", "2 gece otel konaklaması (oda kahvaltı)", "Rehberlik"],
    haric: ["Schengen vizesi", "Yemekler", "Müze girişleri"],
    program: [
      { baslik: "1. Gün", metin: "Sabah Kavala: Su kemerleri, Mehmet Ali Paşa İmareti, liman. Akşam Selanik'e geçiş." },
      { baslik: "2. Gün", metin: "Selanik: Atatürk Evi, Beyaz Kule, Aristotelous Meydanı, Ladadika." },
      { baslik: "3. Gün", metin: "Kahvaltı sonrası dönüş." },
    ],
  },
  {
    slug: "istanbul-anadolu-yakasi-turu-2027-01-17",
    kapakFoto: "/ornek/kuzguncuk.jpg",
    baslik: "İstanbul Anadolu Yakası Turu",
    kategori: "GUNUBIRLIK",
    konum: "Kuzguncuk, Beylerbeyi, Kadıköy",
    sure: "Günübirlik",
    baslangic: g("2027-01-17"),
    fiyat: 1300,
    kalkisYeri: "İzmit Otogar",
    kalkisSaati: "08:00",
    ozet: "Kuzguncuk'un renkli sokakları, Beylerbeyi Sarayı ve Kadıköy çarşısı.",
    aciklama: "Boğaz kıyısında bir gün: Kuzguncuk, Beylerbeyi ve Kadıköy.",
    program: [{ baslik: "1. Gün", metin: "Kuzguncuk sokakları, Beylerbeyi Sarayı (dıştan), Çengelköy, Kadıköy çarşısında serbest zaman." }],
  },
];

async function main() {
  const sayi = await prisma.tur.count();
  if (sayi > 0) {
    console.log(`Veritabanında zaten ${sayi} tur var; örnekler eklenmedi.`);
    return;
  }
  for (const o of ornekler) {
    await prisma.tur.create({
      data: {
        ...o,
        kontenjan: 46,
        dahil: "dahil" in o ? o.dahil : DAHIL_GUNUBIRLIK,
        haric: "haric" in o ? o.haric : HARIC_GUNUBIRLIK,
        yayinda: true,
        oneCikan: o.slug.startsWith("kapadokya"),
      },
    });
  }
  console.log(`${ornekler.length} örnek tur eklendi.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
