import { z } from "zod";
import { KATEGORILER, PARA_BIRIMLERI } from "./site";

const satirlar = (s: string) =>
  s
    .split(/\r?\n/)
    .map((x) => x.replace(/^[-•*\s]+/, "").trim())
    .filter(Boolean)
    .slice(0, 40);

const gun = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Geçerli bir tarih seçin");
const kisaMetin = (ad: string, azami: number) => z.string().trim().min(1, `${ad} boş olamaz`).max(azami, `${ad} en fazla ${azami} karakter olabilir`);
const istegeBagli = (azami: number) =>
  z
    .string()
    .trim()
    .max(azami)
    .transform((s) => s || null);

export const turSemasi = z
  .object({
    baslik: kisaMetin("Başlık", 140),
    kategori: z.enum(KATEGORILER.map((k) => k.kod) as [string, ...string[]], { message: "Kategori seçin" }),
    konum: kisaMetin("Konum", 120),
    sure: kisaMetin("Süre", 60),
    baslangic: gun,
    bitis: z.union([gun, z.literal("")]).transform((s) => s || null),
    fiyat: z.coerce.number({ message: "Fiyat girin" }).int("Fiyat tam sayı olmalı").min(0, "Fiyat negatif olamaz").max(10_000_000),
    paraBirimi: z.enum(PARA_BIRIMLERI),
    kontenjan: z.union([z.literal(""), z.coerce.number().int().min(1).max(10_000)]).transform((v) => (v === "" ? null : v)),
    kalkisYeri: istegeBagli(200),
    kalkisSaati: istegeBagli(40),
    ozet: z.string().trim().max(300, "Kısa açıklama en fazla 300 karakter olabilir"),
    aciklama: z.string().trim().max(8000),
    dahil: z.string().max(6000).transform(satirlar),
    haric: z.string().max(6000).transform(satirlar),
    program: z
      .string()
      .transform((s, ctx) => {
        try {
          return JSON.parse(s || "[]");
        } catch {
          ctx.addIssue({ code: "custom", message: "Program okunamadı" });
          return z.NEVER;
        }
      })
      .pipe(
        z
          .array(z.object({ baslik: z.string().trim().max(80), metin: z.string().trim().max(4000) }))
          .max(30)
          .transform((g) => g.filter((x) => x.baslik || x.metin)),
      ),
    yayinda: z.literal("on").optional().transform(Boolean),
    oneCikan: z.literal("on").optional().transform(Boolean),
  })
  .refine((v) => !v.bitis || v.bitis >= v.baslangic, { message: "Bitiş tarihi başlangıçtan önce olamaz", path: ["bitis"] });

export type TurGirdisi = z.infer<typeof turSemasi>;

export const girisSemasi = z.object({
  email: z.string().trim().toLowerCase().email("Geçerli bir e-posta girin").max(200),
  sifre: z.string().min(1, "Şifre girin").max(200),
});
