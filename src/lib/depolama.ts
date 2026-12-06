import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { del, put } from "@vercel/blob";

// Tur fotoğrafları: BLOB_READ_WRITE_TOKEN varsa Vercel Blob (public store), yoksa yereldeki .yuklemeler/ klasörü
// (yalnızca geliştirme için; /dosya/<ad> yolundan sunulur).

export const YEREL_KLASOR = path.join(process.cwd(), ".yuklemeler");
const AZAMI_BAYT = 5 * 1024 * 1024;

const TURLER: { mime: string; uzanti: string; imza: (b: Buffer) => boolean }[] = [
  { mime: "image/jpeg", uzanti: "jpg", imza: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { mime: "image/png", uzanti: "png", imza: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { mime: "image/webp", uzanti: "webp", imza: (b) => b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP" },
];

export class YuklemeHatasi extends Error {}

/** Fotoğrafı doğrular, kaydeder ve herkese açık adresini döner */
export async function fotoKaydet(dosya: File): Promise<string> {
  if (dosya.size === 0) throw new YuklemeHatasi("Boş dosya");
  if (dosya.size > AZAMI_BAYT) throw new YuklemeHatasi("Fotoğraf 5 MB'tan büyük olamaz");
  const veri = Buffer.from(await dosya.arrayBuffer());
  const tur = TURLER.find((t) => t.imza(veri));
  if (!tur) throw new YuklemeHatasi("Yalnızca JPG, PNG veya WEBP fotoğraf yüklenebilir");

  const ad = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${tur.uzanti}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const sonuc = await put(`turlar/${ad}`, veri, { access: "public", contentType: tur.mime, addRandomSuffix: false });
    return sonuc.url;
  }
  if (process.env.VERCEL) throw new YuklemeHatasi("Fotoğraf deposu ayarlı değil (BLOB_READ_WRITE_TOKEN)");
  await mkdir(YEREL_KLASOR, { recursive: true });
  await writeFile(path.join(YEREL_KLASOR, ad), veri);
  return `/dosya/${ad}`;
}

/** Artık kullanılmayan fotoğrafı siler (hata verirse sessizce geçer) */
export async function fotoSil(url: string | null | undefined) {
  if (!url) return;
  try {
    if (url.startsWith("/dosya/")) {
      const ad = path.basename(url);
      await unlink(path.join(YEREL_KLASOR, ad));
    } else if (url.includes(".blob.vercel-storage.com") && process.env.BLOB_READ_WRITE_TOKEN) {
      await del(url);
    }
  } catch (e) {
    console.error("Foto silinemedi:", e);
  }
}

export async function yerelOku(ad: string) {
  const temiz = path.basename(ad);
  if (!/^[a-z0-9-]+\.(jpg|png|webp)$/.test(temiz)) return null;
  try {
    const veri = await readFile(path.join(YEREL_KLASOR, temiz));
    const uzanti = temiz.split(".").pop()!;
    const mime = TURLER.find((t) => t.uzanti === uzanti)!.mime;
    return { veri, mime };
  } catch {
    return null;
  }
}
