/*
  Yönetim paneline giriş yapacak kullanıcıyı oluşturur (varsa şifresini sıfırlar).
  Şifre komut satırında değil, ortam değişkeninde verilir (terminal geçmişine düşmesin):

    PowerShell:
      $env:YONETICI_SIFRE = "en-az-10-karakter-1"
      npx tsx --env-file=.env scripts/yonetici-olustur.ts --email ornek@firma.com --ad "Ad Soyad"
      Remove-Item Env:YONETICI_SIFRE
*/
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

function arguman(ad: string) {
  const i = process.argv.indexOf(`--${ad}`);
  return i > -1 ? process.argv[i + 1] : undefined;
}

async function main() {
  const email = arguman("email")?.trim().toLowerCase();
  const ad = arguman("ad")?.trim();
  const sifre = process.env.YONETICI_SIFRE ?? "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("--email geçerli bir e-posta olmalı");
  if (!ad) throw new Error('--ad "Ad Soyad" gerekli');
  if (sifre.length < 10 || !/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(sifre) || !/\d/.test(sifre)) {
    throw new Error("YONETICI_SIFRE en az 10 karakter olmalı ve harf + rakam içermeli");
  }

  const prisma = new PrismaClient();
  try {
    const sifreHash = await bcrypt.hash(sifre, 12);
    const y = await prisma.yonetici.upsert({
      where: { email },
      create: { email, ad, sifreHash },
      update: { ad, sifreHash, basarisizDeneme: 0, kilitliKadar: null },
    });
    console.log(`Hazır: ${y.email} (${y.ad})`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error("Hata:", e instanceof Error ? e.message : e);
  process.exit(1);
});
