import { yerelOku } from "@/lib/depolama";

// Yalnızca yerel geliştirmede kullanılır: .yuklemeler/ klasöründeki tur fotoğraflarını sunar.
// (Canlıda fotoğraflar Vercel Blob adresinden gelir.)
export async function GET(_req: Request, { params }: { params: Promise<{ ad: string }> }) {
  const dosya = await yerelOku((await params).ad);
  if (!dosya) return new Response("Bulunamadı", { status: 404 });
  return new Response(new Uint8Array(dosya.veri), {
    headers: { "Content-Type": dosya.mime, "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
