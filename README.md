# HollyDem Tur — Tur Sitesi

Günübirlik, konaklamalı ve yurt dışı turların listelendiği site + turların girildiği yönetim paneli.

- Next.js 15 (App Router), React 19, TypeScript, Tailwind 4, Framer Motion
- Prisma 6 + Postgres (Neon), Vercel Blob (fotoğraflar)
- Rezervasyon: tur bilgisiyle hazır WhatsApp mesajı (ödeme yok)

## Sayfalar

| Yol | Açıklama |
| --- | --- |
| `/` | Açılış, arama + kategori filtresi, yaklaşan turlar |
| `/tur/[slug]` | Tur detayı: program, dahil/hariç, fiyat, WhatsApp rezervasyon |
| `/yonetim` | Yönetim paneli (giriş gerekir): tur ekle, düzenle, kopyala, yayından kaldır, sil |

Firma bilgileri (telefon, WhatsApp, adres, unvan): `src/lib/site.ts`. Şu an **örnek** değerler var;
gerçekleri girilince `ornekIcerik: false` yapın (o zamana kadar Google dizine eklemez).

## Vercel'e kurulum (ilk sefer)

1. GitHub'da repoyu Vercel'e bağlayın (Add New → Project).
2. **Storage → Neon (Postgres)** oluşturup projeye bağlayın → `DATABASE_URL` ve `DATABASE_URL_UNPOOLED` otomatik eklenir.
3. **Storage → Blob** oluşturun (erişim: *public*) ve projeye bağlayın → `BLOB_READ_WRITE_TOKEN` eklenir.
4. **Settings → Environment Variables**: `OTURUM_SECRET` ekleyin (`.env.example` içindeki komutla üretin).
5. Deploy edin. Build sırasında veritabanı tabloları otomatik oluşturulur (`prisma migrate deploy`).
6. Yönetici hesabını oluşturun (kendi bilgisayarınızdan, canlı veritabanı adresiyle):

   ```powershell
   # .env.canli dosyasına Vercel'deki DATABASE_URL ve DATABASE_URL_UNPOOLED değerlerini yazın (repoya girmez)
   $env:YONETICI_SIFRE = "en-az-10-karakter-ve-rakam"
   npx tsx --env-file=.env.canli scripts/yonetici-olustur.ts --email ad@firma.com --ad "Ad Soyad"
   Remove-Item Env:YONETICI_SIFRE
   ```

   Aynı komut şifre sıfırlamak için de kullanılır.

7. İsterseniz örnek turları yükleyin: `npx tsx --env-file=.env.canli prisma/seed.ts` (veritabanı boşsa ekler).

## Yerel geliştirme

```powershell
npm install
npx prisma dev -n hollydem -d      # yerel Postgres (Docker gerekmez)
# .env: DATABASE_URL ve DATABASE_URL_UNPOOLED = yukarıdaki komutun verdiği postgres://... adresi
#       sonuna &connection_limit=1&pgbouncer=true ekleyin; OTURUM_SECRET'ı doldurun
npx prisma migrate dev
npm run db:seed
npm run dev
```

Yerelde `BLOB_READ_WRITE_TOKEN` yoksa fotoğraflar `.yuklemeler/` klasörüne kaydedilir.

## Notlar

- Tur adresi (slug) ilk yayından sonra değişmez; Instagram'da paylaşılan bağlantılar bozulmaz.
- "Kopyala" aynı turu yeni bir tarih için taslak olarak çoğaltır.
- Geçmiş turlar sitede görünmez; panelde "Geçmiş" sekmesinde durur.
- Girişte 5 hatalı denemeden sonra hesap 15 dakika kilitlenir.
