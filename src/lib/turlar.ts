import "server-only";
import { cache } from "react";
import type { Tur } from "@prisma/client";
import { prisma } from "./prisma";
import { bugun } from "./bicim";

export type ProgramGunu = { baslik: string; metin: string };

export function programOku(deger: unknown): ProgramGunu[] {
  if (!Array.isArray(deger)) return [];
  return deger
    .filter((g): g is Record<string, unknown> => !!g && typeof g === "object")
    .map((g) => ({ baslik: String(g.baslik ?? ""), metin: String(g.metin ?? "") }))
    .filter((g) => g.baslik || g.metin);
}

/** Liste kartı için istemciye giden sade tur verisi (tarihler ISO metin) */
export type TurKart = {
  slug: string;
  baslik: string;
  kategori: string;
  konum: string;
  sure: string;
  baslangic: string;
  bitis: string | null;
  fiyat: number;
  paraBirimi: string;
  kapakFoto: string | null;
  oneCikan: boolean;
};

export function kartaCevir(t: Tur): TurKart {
  return {
    slug: t.slug,
    baslik: t.baslik,
    kategori: t.kategori,
    konum: t.konum,
    sure: t.sure,
    baslangic: t.baslangic.toISOString(),
    bitis: t.bitis ? t.bitis.toISOString() : null,
    fiyat: t.fiyat,
    paraBirimi: t.paraBirimi,
    kapakFoto: t.kapakFoto,
    oneCikan: t.oneCikan,
  };
}

/** Yayındaki, bitmemiş turlar; en yakın tarih önce */
export async function yaklasanTurlar() {
  const gun = bugun();
  const turlar = await prisma.tur.findMany({
    where: { yayinda: true, OR: [{ baslangic: { gte: gun } }, { bitis: { gte: gun } }] },
    orderBy: [{ baslangic: "asc" }, { baslik: "asc" }],
  });
  return turlar.map(kartaCevir);
}

export const turGetir = cache(async (slug: string) => {
  return prisma.tur.findFirst({ where: { slug, yayinda: true } });
});

/** Aynı kategoriden, yaklaşan başka turlar (detay sayfasının altı için) */
export async function benzerTurlar(tur: Tur, adet = 3) {
  const gun = bugun();
  const turlar = await prisma.tur.findMany({
    where: { yayinda: true, kategori: tur.kategori, id: { not: tur.id }, baslangic: { gte: gun } },
    orderBy: { baslangic: "asc" },
    take: adet,
  });
  return turlar.map(kartaCevir);
}

export function turBitti(t: Pick<Tur, "baslangic" | "bitis">) {
  const son = t.bitis ?? t.baslangic;
  return son.getTime() < bugun().getTime();
}
