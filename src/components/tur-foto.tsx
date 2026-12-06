import Image from "next/image";

// Turun kapak fotoğrafı. Fotoğraf yüklenmemişse, gidilecek yerin adıyla markalı bir zemin gösterilir.
// Zemin rengi yer adına göre sabit seçilir: her kart aynı görünmesin, ama yenilemede değişmesin.

const ZEMINLER = [
  "linear-gradient(160deg,#2fa0a4 0%,#0b3d45 100%)",
  "linear-gradient(160deg,#f2b632 0%,#c0731a 100%)",
  "linear-gradient(160deg,#11545d 0%,#072a30 100%)",
  "linear-gradient(160deg,#5aa3a8 0%,#1a7377 100%)",
  "linear-gradient(160deg,#e0864a 0%,#8a3b1a 100%)",
];

function zeminSec(metin: string) {
  let h = 0;
  for (const c of metin) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return ZEMINLER[h % ZEMINLER.length];
}

export function TurFoto({
  src,
  konum,
  alt,
  sizes,
  priority = false,
  buyuk = false,
}: {
  src: string | null;
  konum: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  buyuk?: boolean;
}) {
  if (src) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />;
  }
  const yer = konum.split(",")[0].trim();
  return (
    <div role="img" aria-label={alt} className="absolute inset-0 overflow-hidden" style={{ background: zeminSec(konum) }}>
      <svg aria-hidden="true" viewBox="0 0 200 120" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <circle cx="150" cy="34" r="15" fill="#fff" opacity="0.22" />
        <path d="M0 92 L38 60 L62 78 L98 44 L140 82 L166 66 L200 88 V120 H0Z" fill="#fff" opacity="0.13" />
        <path d="M0 104 C30 96 52 110 84 102 S140 94 170 104 S196 108 200 106 V120 H0Z" fill="#fff" opacity="0.16" />
      </svg>
      <span
        className={`absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 text-center font-dar font-bold uppercase leading-none tracking-[0.02em] text-white/95 drop-shadow ${
          buyuk ? "text-[44px] sm:text-[72px]" : "text-[34px]"
        }`}
      >
        {yer}
      </span>
    </div>
  );
}
