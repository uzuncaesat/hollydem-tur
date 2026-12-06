// Tarih ve para biçimleri. Tur tarihleri yalnızca gün içerir (saat yok); UTC gece yarısı olarak saklanır,
// bu yüzden gösterirken de UTC kullanılır — saat dilimi kayması olmaz.

const gunAy = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", timeZone: "UTC" });
const gunAyYil = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const kisaGunAy = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "short", timeZone: "UTC" });
const haftaGunu = new Intl.DateTimeFormat("tr-TR", { weekday: "long", timeZone: "UTC" });

export const tarihUzun = (d: Date) => gunAyYil.format(d);
export const tarihKisa = (d: Date) => kisaGunAy.format(d);
export const gunAdi = (d: Date) => haftaGunu.format(d);

/** "20 Aralık 2026" ya da "30 Aralık 2026 – 1 Ocak 2027" */
export function tarihAraligi(bas: Date, bit?: Date | null) {
  if (!bit || bit.getTime() === bas.getTime()) return tarihUzun(bas);
  if (bas.getUTCFullYear() === bit.getUTCFullYear()) return `${gunAy.format(bas)} – ${tarihUzun(bit)}`;
  return `${tarihUzun(bas)} – ${tarihUzun(bit)}`;
}

export function fiyatBicim(tutar: number, paraBirimi: string) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: paraBirimi,
    maximumFractionDigits: 0,
  }).format(tutar);
}

/** "YYYY-AA-GG" → UTC gece yarısı */
export function gunuTarihe(s: string) {
  return new Date(`${s}T00:00:00.000Z`);
}

/** Tarih → "YYYY-AA-GG" (form alanları için) */
export function tarihiGune(d: Date | null | undefined) {
  return d ? d.toISOString().slice(0, 10) : "";
}

/** İstanbul saatine göre bugünün tarihi (UTC gece yarısı) */
export function bugun() {
  const s = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  return gunuTarihe(s);
}

const HARF: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", Ç: "c", Ğ: "g", Ö: "o", Ş: "s", Ü: "u" };

/** Türkçe karakterleri sadeleştirip URL parçası üretir: "Bolu Abant Turu" → "bolu-abant-turu" */
export function slugla(metin: string) {
  return metin
    .replace(/[çğıİöşüÇĞÖŞÜ]/g, (h) => HARF[h] ?? h)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
