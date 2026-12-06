"use server";

import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { oturumAc, oturumKapat, yoneticiGerekli } from "@/lib/oturum";
import { girisSemasi, turSemasi } from "@/lib/dogrulama";
import { fotoKaydet, fotoSil, YuklemeHatasi } from "@/lib/depolama";
import { gunuTarihe, slugla } from "@/lib/bicim";

// ---------- Giriş / çıkış ----------

const AZAMI_DENEME = 5;
const KILIT_DK = 15;
// Kullanıcı yokken de bcrypt çalışsın (yanıt süresinden e-posta tahmin edilemesin)
let sahteHash: string | undefined;
const sahte = () => (sahteHash ??= bcrypt.hashSync(crypto.randomUUID(), 12));

export type GirisDurumu = { hata?: string; email?: string };

export async function girisYap(_onceki: GirisDurumu, fd: FormData): Promise<GirisDurumu> {
  const v = girisSemasi.safeParse({ email: fd.get("email"), sifre: fd.get("sifre") });
  const email = String(fd.get("email") ?? "").slice(0, 200);
  if (!v.success) return { hata: "E-posta veya şifre hatalı", email };

  const y = await prisma.yonetici.findUnique({ where: { email: v.data.email } });
  if (y?.kilitliKadar && y.kilitliKadar > new Date()) {
    return { hata: `Çok fazla hatalı deneme. ${KILIT_DK} dakika sonra tekrar deneyin.`, email };
  }
  const dogru = await bcrypt.compare(v.data.sifre, y?.sifreHash ?? sahte());
  if (!y || !dogru) {
    if (y) {
      const deneme = y.basarisizDeneme + 1;
      await prisma.yonetici.update({
        where: { id: y.id },
        data:
          deneme >= AZAMI_DENEME
            ? { basarisizDeneme: 0, kilitliKadar: new Date(Date.now() + KILIT_DK * 60_000) }
            : { basarisizDeneme: deneme },
      });
    }
    return { hata: "E-posta veya şifre hatalı", email };
  }
  await prisma.yonetici.update({ where: { id: y.id }, data: { basarisizDeneme: 0, kilitliKadar: null } });
  await oturumAc({ id: y.id, email: y.email, ad: y.ad });
  redirect("/yonetim");
}

export async function cikisYap() {
  await oturumKapat();
  redirect("/yonetim/giris");
}

// ---------- Turlar ----------

export type KayitDurumu = { hata?: string; alanlar?: Record<string, string> };

function yenile(...sluglar: (string | null | undefined)[]) {
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath("/yonetim");
  for (const s of new Set(sluglar)) if (s) revalidatePath(`/tur/${s}`);
}

async function benzersizSlug(baslik: string, baslangic: string, haricId?: string) {
  const kok = slugla(baslik) || "tur";
  const adaylar = [kok, `${kok}-${baslangic}`];
  for (let i = 2; i < 50; i++) adaylar.push(`${kok}-${baslangic}-${i}`);
  for (const aday of adaylar) {
    const var_ = await prisma.tur.findUnique({ where: { slug: aday }, select: { id: true } });
    if (!var_ || var_.id === haricId) return aday;
  }
  return `${kok}-${Date.now().toString(36)}`;
}

/** Kopyalanan turlar aynı fotoğrafı paylaşabilir: başka hiçbir turda kullanılmıyorsa depodan sil */
async function kullanilmiyorsaSil(urller: (string | null)[]) {
  for (const url of new Set(urller)) {
    if (!url) continue;
    const kullanan = await prisma.tur.count({ where: { OR: [{ kapakFoto: url }, { galeri: { has: url } }] } });
    if (!kullanan) await fotoSil(url);
  }
}

const dosyalar = (fd: FormData, ad: string) => fd.getAll(ad).filter((d): d is File => d instanceof File && d.size > 0);

export async function turKaydet(_onceki: KayitDurumu, fd: FormData): Promise<KayitDurumu> {
  await yoneticiGerekli();

  const id = typeof fd.get("id") === "string" && fd.get("id") ? String(fd.get("id")) : undefined;
  const ham = Object.fromEntries(
    ["baslik", "kategori", "konum", "sure", "baslangic", "bitis", "fiyat", "paraBirimi", "kontenjan", "kalkisYeri", "kalkisSaati", "ozet", "aciklama", "dahil", "haric", "program", "yayinda", "oneCikan"].map(
      (k) => [k, fd.get(k) ?? undefined],
    ),
  );
  const v = turSemasi.safeParse(ham);
  if (!v.success) {
    const alanlar: Record<string, string> = {};
    for (const s of v.error.issues) alanlar[String(s.path[0] ?? "genel")] ??= s.message;
    return { hata: "Lütfen işaretli alanları düzeltin.", alanlar };
  }
  const d = v.data;

  const mevcut = id ? await prisma.tur.findUnique({ where: { id } }) : null;
  if (id && !mevcut) return { hata: "Tur bulunamadı; silinmiş olabilir." };

  // Fotoğraflar
  const yeniYuklenen: string[] = [];
  let kapakFoto = mevcut?.kapakFoto ?? null;
  const silinecek: string[] = [];
  let galeri: string[];
  try {
    const kapak = dosyalar(fd, "kapak")[0];
    if (kapak) {
      const url = await fotoKaydet(kapak);
      yeniYuklenen.push(url);
      if (kapakFoto) silinecek.push(kapakFoto);
      kapakFoto = url;
    } else if (fd.get("kapakKaldir") === "on" && kapakFoto) {
      silinecek.push(kapakFoto);
      kapakFoto = null;
    }

    const eski = mevcut?.galeri ?? [];
    const kalan = new Set(fd.getAll("galeriKalan").map(String));
    galeri = eski.filter((u) => kalan.has(u));
    silinecek.push(...eski.filter((u) => !kalan.has(u)));
    for (const f of dosyalar(fd, "galeriYeni").slice(0, 12)) {
      const url = await fotoKaydet(f);
      yeniYuklenen.push(url);
      galeri.push(url);
    }
    galeri = galeri.slice(0, 24);
  } catch (e) {
    await Promise.all(yeniYuklenen.map(fotoSil));
    if (e instanceof YuklemeHatasi) return { hata: e.message };
    console.error("Tur foto yükleme hatası:", e);
    return { hata: "Fotoğraf yüklenemedi. Tekrar deneyin." };
  }

  const veri = {
    baslik: d.baslik,
    kategori: d.kategori,
    konum: d.konum,
    sure: d.sure,
    baslangic: gunuTarihe(d.baslangic),
    bitis: d.bitis ? gunuTarihe(d.bitis) : null,
    fiyat: d.fiyat,
    paraBirimi: d.paraBirimi,
    kontenjan: d.kontenjan,
    kalkisYeri: d.kalkisYeri,
    kalkisSaati: d.kalkisSaati,
    ozet: d.ozet,
    aciklama: d.aciklama,
    dahil: d.dahil,
    haric: d.haric,
    program: d.program,
    yayinda: d.yayinda,
    oneCikan: d.oneCikan,
    kapakFoto,
    galeri,
  };

  let slug: string;
  try {
    if (mevcut) {
      // Yayına girmiş turun adresi sabit kalır (paylaşılan bağlantılar bozulmasın); taslakta başlık/tarihe göre yenilenir
      slug = mevcut.yayinda ? mevcut.slug : await benzersizSlug(d.baslik, d.baslangic, mevcut.id);
      Object.assign(veri, { slug });
      await prisma.tur.update({ where: { id: mevcut.id }, data: veri });
    } else {
      slug = await benzersizSlug(d.baslik, d.baslangic);
      await prisma.tur.create({ data: { ...veri, slug } });
    }
  } catch (e) {
    await Promise.all(yeniYuklenen.map(fotoSil));
    console.error("Tur kaydetme hatası:", e);
    return { hata: "Tur kaydedilemedi. Tekrar deneyin." };
  }

  await kullanilmiyorsaSil(silinecek);
  yenile(slug, mevcut?.slug);
  redirect(`/yonetim?kaydedildi=${encodeURIComponent(d.baslik)}`);
}

export async function turSil(fd: FormData) {
  await yoneticiGerekli();
  const id = String(fd.get("id") ?? "");
  const tur = await prisma.tur.findUnique({ where: { id } });
  if (!tur) redirect("/yonetim");
  await prisma.tur.delete({ where: { id } });
  await kullanilmiyorsaSil([tur.kapakFoto, ...tur.galeri]);
  yenile(tur.slug);
  redirect("/yonetim?silindi=1");
}

export async function yayinDegistir(fd: FormData) {
  await yoneticiGerekli();
  const id = String(fd.get("id") ?? "");
  const tur = await prisma.tur.findUnique({ where: { id }, select: { slug: true, yayinda: true } });
  if (!tur) return;
  await prisma.tur.update({ where: { id }, data: { yayinda: !tur.yayinda } });
  yenile(tur.slug);
}

/** Aynı turu yeni bir tarih için çoğaltır (taslak olarak) ve düzenleme sayfasını açar */
export async function turKopyala(fd: FormData) {
  await yoneticiGerekli();
  const id = String(fd.get("id") ?? "");
  const t = await prisma.tur.findUnique({ where: { id } });
  if (!t) redirect("/yonetim");
  const slug = await benzersizSlug(`${t.baslik} kopya`, t.baslangic.toISOString().slice(0, 10));
  const yeni = await prisma.tur.create({
    data: {
      slug,
      baslik: `${t.baslik} (kopya)`,
      kategori: t.kategori,
      konum: t.konum,
      sure: t.sure,
      baslangic: t.baslangic,
      bitis: t.bitis,
      fiyat: t.fiyat,
      paraBirimi: t.paraBirimi,
      kontenjan: t.kontenjan,
      kalkisYeri: t.kalkisYeri,
      kalkisSaati: t.kalkisSaati,
      kapakFoto: t.kapakFoto,
      galeri: t.galeri,
      ozet: t.ozet,
      aciklama: t.aciklama,
      dahil: t.dahil,
      haric: t.haric,
      program: (t.program ?? []) as Prisma.InputJsonValue,
      yayinda: false,
      oneCikan: false,
    },
  });
  revalidatePath("/yonetim");
  redirect(`/yonetim/turlar/${yeni.id}?kopya=1`);
}
