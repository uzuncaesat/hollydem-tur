"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useActionState, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, LoaderCircle, Plus, Trash2, X } from "lucide-react";
import { turKaydet, type KayitDurumu } from "../actions";
import { KATEGORILER, PARA_BIRIMLERI } from "@/lib/site";

export type FormTuru = {
  id?: string;
  baslik: string;
  kategori: string;
  konum: string;
  sure: string;
  baslangic: string;
  bitis: string;
  fiyat: number | "";
  paraBirimi: string;
  kontenjan: number | "";
  kalkisYeri: string;
  kalkisSaati: string;
  ozet: string;
  aciklama: string;
  dahil: string;
  haric: string;
  program: { baslik: string; metin: string }[];
  yayinda: boolean;
  oneCikan: boolean;
  kapakFoto: string | null;
  galeri: string[];
};

const AZAMI_KENAR = 1800;

/** Telefondan gelen büyük fotoğrafları gönderimden önce küçültür (JPEG) */
async function kucult(dosya: File): Promise<File> {
  if (!dosya.type.startsWith("image/")) return dosya;
  try {
    const bmp = await createImageBitmap(dosya);
    const oran = Math.min(1, AZAMI_KENAR / Math.max(bmp.width, bmp.height));
    if (oran === 1 && dosya.size < 900_000) return dosya;
    const tuval = document.createElement("canvas");
    tuval.width = Math.round(bmp.width * oran);
    tuval.height = Math.round(bmp.height * oran);
    tuval.getContext("2d")!.drawImage(bmp, 0, 0, tuval.width, tuval.height);
    const blob = await new Promise<Blob | null>((r) => tuval.toBlob(r, "image/jpeg", 0.82));
    if (!blob) return dosya;
    return new File([blob], dosya.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return dosya;
  }
}

const alanSinifi = "w-full rounded-xl border-2 border-cizgi bg-white px-3.5 text-[15.5px] outline-none focus:border-turkuaz aria-[invalid=true]:border-[#c8323a]";

function Alan({ ad, etiket, hata, ipucu, children }: { ad: string; etiket: string; hata?: string; ipucu?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={ad} className="text-[14.5px] font-bold text-metin">
        {etiket}
      </label>
      {children}
      {hata ? (
        <p id={`${ad}-hata`} className="text-[13.5px] font-semibold text-[#a12a31]">
          {hata}
        </p>
      ) : ipucu ? (
        <p className="text-[13px] text-soluk">{ipucu}</p>
      ) : null}
    </div>
  );
}

export function TurFormu({ tur }: { tur: FormTuru }) {
  const [durum, eylem, bekliyor] = useActionState<KayitDurumu, FormData>(turKaydet, {});
  const [hazirlaniyor, setHazirlaniyor] = useState(false);
  const [program, setProgram] = useState(tur.program.length ? tur.program : [{ baslik: "1. Gün", metin: "" }]);
  const [galeri, setGaleri] = useState(tur.galeri);
  const [kapakKaldir, setKapakKaldir] = useState(false);
  const [kapakOnizleme, setKapakOnizleme] = useState<string | null>(null);
  const [yeniGaleri, setYeniGaleri] = useState<string[]>([]);
  const kapakRef = useRef<HTMLInputElement>(null);
  const galeriRef = useRef<HTMLInputElement>(null);
  const h = durum.alanlar ?? {};
  const mesgul = bekliyor || hazirlaniyor;

  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    // Form, React'in otomatik sıfırlamasına girmesin diye elle gönderiliyor (hata olursa yazılanlar kaybolmasın)
    e.preventDefault();
    setHazirlaniyor(true);
    const fd = new FormData(e.currentTarget);
    fd.delete("kapak");
    fd.delete("galeriYeni");
    const kapak = kapakRef.current?.files?.[0];
    if (kapak) fd.append("kapak", await kucult(kapak));
    for (const f of Array.from(galeriRef.current?.files ?? []).slice(0, 12)) fd.append("galeriYeni", await kucult(f));
    setHazirlaniyor(false);
    startTransition(() => eylem(fd));
  }

  const programGuncelle = (i: number, alan: "baslik" | "metin", deger: string) =>
    setProgram((p) => p.map((g, j) => (j === i ? { ...g, [alan]: deger } : g)));
  const programTasi = (i: number, yon: -1 | 1) =>
    setProgram((p) => {
      const k = [...p];
      const j = i + yon;
      if (j < 0 || j >= k.length) return p;
      [k[i], k[j]] = [k[j], k[i]];
      return k;
    });

  const gorunenKapak = kapakOnizleme ?? (kapakKaldir ? null : tur.kapakFoto);

  return (
    <form onSubmit={gonder} noValidate className="flex flex-col gap-6">
      {tur.id ? <input type="hidden" name="id" value={tur.id} /> : null}
      <input type="hidden" name="program" value={JSON.stringify(program)} />
      {galeri.map((u) => (
        <input key={u} type="hidden" name="galeriKalan" value={u} />
      ))}

      {durum.hata ? (
        <p role="alert" className="rounded-xl bg-[#fdecec] px-4 py-3 text-[15px] font-semibold text-[#a12a31]">
          {durum.hata}
        </p>
      ) : null}

      {/* Temel bilgiler */}
      <section className="flex flex-col gap-5 rounded-2xl bg-white p-5 ring-1 ring-cizgi sm:p-6">
        <h2 className="text-[18px] font-extrabold text-metin">Temel bilgiler</h2>
        <Alan ad="baslik" etiket="Tur adı" hata={h.baslik} ipucu="Ör. Safranbolu ve Amasra Gezisi">
          <input id="baslik" name="baslik" defaultValue={tur.baslik} required maxLength={140} aria-invalid={!!h.baslik} className={`${alanSinifi} h-12`} />
        </Alan>
        <div className="grid gap-5 sm:grid-cols-3">
          <Alan ad="kategori" etiket="Kategori" hata={h.kategori}>
            <select id="kategori" name="kategori" defaultValue={tur.kategori} aria-invalid={!!h.kategori} className={`${alanSinifi} h-12`}>
              {KATEGORILER.map((k) => (
                <option key={k.kod} value={k.kod}>
                  {k.menuAd}
                </option>
              ))}
            </select>
          </Alan>
          <Alan ad="konum" etiket="Gidilecek yer(ler)" hata={h.konum} ipucu="Virgülle ayırın: Safranbolu, Amasra">
            <input id="konum" name="konum" defaultValue={tur.konum} required maxLength={120} aria-invalid={!!h.konum} className={`${alanSinifi} h-12`} />
          </Alan>
          <Alan ad="sure" etiket="Süre" hata={h.sure} ipucu="Ör. Günübirlik, 1 Gece 2 Gün">
            <input id="sure" name="sure" defaultValue={tur.sure} required maxLength={60} list="sure-onerileri" aria-invalid={!!h.sure} className={`${alanSinifi} h-12`} />
            <datalist id="sure-onerileri">
              <option value="Günübirlik" />
              <option value="1 Gece 2 Gün" />
              <option value="2 Gece 3 Gün" />
              <option value="3 Gece 4 Gün" />
            </datalist>
          </Alan>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Alan ad="baslangic" etiket="Başlangıç tarihi" hata={h.baslangic}>
            <input id="baslangic" name="baslangic" type="date" defaultValue={tur.baslangic} required aria-invalid={!!h.baslangic} className={`${alanSinifi} h-12`} />
          </Alan>
          <Alan ad="bitis" etiket="Bitiş tarihi" hata={h.bitis} ipucu="Günübirlikse boş bırakın">
            <input id="bitis" name="bitis" type="date" defaultValue={tur.bitis} aria-invalid={!!h.bitis} className={`${alanSinifi} h-12`} />
          </Alan>
          <Alan ad="kalkisSaati" etiket="Kalkış saati" hata={h.kalkisSaati}>
            <input id="kalkisSaati" name="kalkisSaati" defaultValue={tur.kalkisSaati} maxLength={40} placeholder="06:30" className={`${alanSinifi} h-12`} />
          </Alan>
          <Alan ad="kontenjan" etiket="Kontenjan (kişi)" hata={h.kontenjan}>
            <input id="kontenjan" name="kontenjan" type="number" min={1} inputMode="numeric" defaultValue={tur.kontenjan} aria-invalid={!!h.kontenjan} className={`${alanSinifi} h-12`} />
          </Alan>
        </div>
        <Alan ad="kalkisYeri" etiket="Kalkış yeri" hata={h.kalkisYeri} ipucu="Ör. Gebze Center önü, İzmit Otogar">
          <input id="kalkisYeri" name="kalkisYeri" defaultValue={tur.kalkisYeri} maxLength={200} className={`${alanSinifi} h-12`} />
        </Alan>
        <div className="grid gap-5 sm:grid-cols-[1fr_160px]">
          <Alan ad="fiyat" etiket="Kişi başı fiyat" hata={h.fiyat}>
            <input id="fiyat" name="fiyat" type="number" min={0} step={1} inputMode="numeric" defaultValue={tur.fiyat} required aria-invalid={!!h.fiyat} className={`${alanSinifi} h-12`} />
          </Alan>
          <Alan ad="paraBirimi" etiket="Para birimi" hata={h.paraBirimi}>
            <select id="paraBirimi" name="paraBirimi" defaultValue={tur.paraBirimi} className={`${alanSinifi} h-12`}>
              {PARA_BIRIMLERI.map((p) => (
                <option key={p} value={p}>
                  {p === "TRY" ? "TL (₺)" : p === "EUR" ? "Euro (€)" : "Dolar ($)"}
                </option>
              ))}
            </select>
          </Alan>
        </div>
      </section>

      {/* Fotoğraflar */}
      <section className="flex flex-col gap-5 rounded-2xl bg-white p-5 ring-1 ring-cizgi sm:p-6">
        <h2 className="text-[18px] font-extrabold text-metin">Fotoğraflar</h2>
        <div className="flex flex-col gap-3">
          <p className="text-[14.5px] font-bold text-metin">Kapak fotoğrafı</p>
          <div className="flex flex-wrap items-start gap-4">
            <div className="relative aspect-[16/10] w-56 overflow-hidden rounded-xl bg-petrol-acik ring-1 ring-cizgi">
              {gorunenKapak ? (
                // Önizleme yerel blob: adresi olabilir, bu yüzden düz <img>
                // eslint-disable-next-line @next/next/no-img-element
                <img src={gorunenKapak} alt="Kapak önizlemesi" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <span className="absolute inset-0 grid place-items-center px-3 text-center text-[13px] text-soluk">Fotoğraf yok — sitede yer adıyla renkli bir zemin görünür</span>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-cizgi px-4 py-2.5 text-[14.5px] font-bold text-petrol hover:border-petrol/40">
                <ImagePlus className="h-5 w-5" aria-hidden="true" /> {tur.kapakFoto || kapakOnizleme ? "Değiştir" : "Fotoğraf seç"}
                <input
                  ref={kapakRef}
                  type="file"
                  name="kapak"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    setKapakOnizleme(f ? URL.createObjectURL(f) : null);
                    if (f) setKapakKaldir(false);
                  }}
                />
              </label>
              {tur.kapakFoto && !kapakOnizleme ? (
                <label className="inline-flex items-center gap-2 text-[14px] text-soluk">
                  <input type="checkbox" name="kapakKaldir" checked={kapakKaldir} onChange={(e) => setKapakKaldir(e.target.checked)} /> Kapak fotoğrafını kaldır
                </label>
              ) : null}
              <p className="max-w-xs text-[13px] text-soluk">Yatay fotoğraf önerilir. JPG, PNG veya WEBP; büyük fotoğraflar otomatik küçültülür.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-cizgi pt-5">
          <p className="text-[14.5px] font-bold text-metin">Galeri</p>
          {galeri.length || yeniGaleri.length ? (
            <ul className="flex flex-wrap gap-3">
              {galeri.map((u) => (
                <li key={u} className="relative h-20 w-28 overflow-hidden rounded-lg ring-1 ring-cizgi">
                  <Image src={u} alt="" fill sizes="112px" className="object-cover" />
                  <button
                    type="button"
                    onClick={() => setGaleri((g) => g.filter((x) => x !== u))}
                    aria-label="Bu fotoğrafı galeriden çıkar"
                    className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#a12a31] shadow"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
              {yeniGaleri.map((u) => (
                <li key={u} className="relative h-20 w-28 overflow-hidden rounded-lg ring-2 ring-turkuaz">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={u} alt="" className="h-full w-full object-cover" />
                  <span className="absolute bottom-1 left-1 rounded bg-turkuaz px-1.5 text-[11px] font-bold text-white">Yeni</span>
                </li>
              ))}
            </ul>
          ) : null}
          <label className="inline-flex cursor-pointer items-center gap-2 self-start rounded-xl border-2 border-cizgi px-4 py-2.5 text-[14.5px] font-bold text-petrol hover:border-petrol/40">
            <ImagePlus className="h-5 w-5" aria-hidden="true" /> Galeriye fotoğraf ekle
            <input
              ref={galeriRef}
              type="file"
              name="galeriYeni"
              multiple
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(e) => setYeniGaleri(Array.from(e.target.files ?? []).slice(0, 12).map((f) => URL.createObjectURL(f)))}
            />
          </label>
          <p className="text-[13px] text-soluk">Tek seferde en fazla 12 fotoğraf. Çok sayıda fotoğrafı birkaç kayıtta ekleyin.</p>
        </div>
      </section>

      {/* Açıklama */}
      <section className="flex flex-col gap-5 rounded-2xl bg-white p-5 ring-1 ring-cizgi sm:p-6">
        <h2 className="text-[18px] font-extrabold text-metin">Açıklama</h2>
        <Alan ad="ozet" etiket="Kısa açıklama" hata={h.ozet} ipucu="Başlığın altında ve Google sonuçlarında görünür (en fazla 300 karakter)">
          <textarea id="ozet" name="ozet" defaultValue={tur.ozet} rows={2} maxLength={300} className={`${alanSinifi} py-3`} />
        </Alan>
        <Alan ad="aciklama" etiket="Tur açıklaması" hata={h.aciklama} ipucu="Paragrafları boş satırla ayırın">
          <textarea id="aciklama" name="aciklama" defaultValue={tur.aciklama} rows={6} className={`${alanSinifi} py-3`} />
        </Alan>
        <div className="grid gap-5 md:grid-cols-2">
          <Alan ad="dahil" etiket="Fiyata dahil olanlar" hata={h.dahil} ipucu="Her satıra bir madde">
            <textarea id="dahil" name="dahil" defaultValue={tur.dahil} rows={6} placeholder={"Ulaşım\nRehberlik hizmeti\nKahvaltı"} className={`${alanSinifi} py-3`} />
          </Alan>
          <Alan ad="haric" etiket="Fiyata dahil olmayanlar" hata={h.haric} ipucu="Her satıra bir madde">
            <textarea id="haric" name="haric" defaultValue={tur.haric} rows={6} placeholder={"Öğle yemeği\nMüze girişleri"} className={`${alanSinifi} py-3`} />
          </Alan>
        </div>
      </section>

      {/* Program */}
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 ring-1 ring-cizgi sm:p-6">
        <h2 className="text-[18px] font-extrabold text-metin">Tur programı</h2>
        {h.program ? <p className="text-[13.5px] font-semibold text-[#a12a31]">{h.program}</p> : null}
        <ol className="flex flex-col gap-4">
          {program.map((g, i) => (
            <li key={i} className="flex flex-col gap-2 rounded-xl border-2 border-cizgi p-4">
              <div className="flex items-center gap-2">
                <input
                  value={g.baslik}
                  onChange={(e) => programGuncelle(i, "baslik", e.target.value)}
                  aria-label={`${i + 1}. bölüm başlığı`}
                  maxLength={80}
                  className={`${alanSinifi} h-10 max-w-xs font-bold`}
                />
                <div className="ml-auto flex gap-1">
                  <button type="button" onClick={() => programTasi(i, -1)} disabled={i === 0} aria-label="Yukarı taşı" className="grid h-9 w-9 place-items-center rounded-lg text-soluk hover:bg-zemin disabled:opacity-30">
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => programTasi(i, 1)}
                    disabled={i === program.length - 1}
                    aria-label="Aşağı taşı"
                    className="grid h-9 w-9 place-items-center rounded-lg text-soluk hover:bg-zemin disabled:opacity-30"
                  >
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setProgram((p) => p.filter((_, j) => j !== i))}
                    aria-label={`${g.baslik || "Bu bölümü"} sil`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-[#a12a31] hover:bg-[#fdecec]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <textarea
                value={g.metin}
                onChange={(e) => programGuncelle(i, "metin", e.target.value)}
                aria-label={`${g.baslik || `${i + 1}. bölüm`} programı`}
                rows={4}
                placeholder="06:30 kalkış, kahvaltı molası, gezilecek yerler…"
                className={`${alanSinifi} py-3`}
              />
            </li>
          ))}
        </ol>
        <button
          type="button"
          onClick={() => setProgram((p) => [...p, { baslik: `${p.length + 1}. Gün`, metin: "" }])}
          className="inline-flex items-center gap-2 self-start rounded-xl border-2 border-dashed border-cizgi px-4 py-2.5 text-[14.5px] font-bold text-petrol hover:border-petrol/40"
        >
          <Plus className="h-5 w-5" aria-hidden="true" /> Gün ekle
        </button>
      </section>

      {/* Yayın */}
      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-cizgi sm:p-6">
        <label className="flex items-start gap-3 text-[15.5px]">
          <input type="checkbox" name="yayinda" defaultChecked={tur.yayinda} className="mt-1 h-4 w-4" />
          <span>
            <span className="font-bold text-metin">Sitede yayınla</span>
            <span className="block text-[13.5px] text-soluk">İşaretli değilse tur taslak olarak kalır, sitede görünmez.</span>
          </span>
        </label>
        <label className="flex items-start gap-3 text-[15.5px]">
          <input type="checkbox" name="oneCikan" defaultChecked={tur.oneCikan} className="mt-1 h-4 w-4" />
          <span>
            <span className="font-bold text-metin">Öne çıkan tur</span>
            <span className="block text-[13.5px] text-soluk">Kartında “Öne çıkan” etiketi görünür.</span>
          </span>
        </label>
      </section>

      <div className="sticky bottom-0 -mx-5 flex items-center gap-3 border-t border-cizgi bg-zemin/95 px-5 py-4 backdrop-blur">
        <button
          type="submit"
          disabled={mesgul}
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-petrol px-6 text-[16px] font-bold text-white hover:bg-petrol-orta disabled:opacity-70"
        >
          {mesgul ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
          {hazirlaniyor ? "Fotoğraflar hazırlanıyor…" : bekliyor ? "Kaydediliyor…" : "Kaydet"}
        </button>
        <Link href="/yonetim" className="rounded-xl px-4 py-3 text-[15px] font-bold text-soluk hover:text-metin">
          Vazgeç
        </Link>
      </div>
    </form>
  );
}
