import type { Config } from "tailwindcss";

// Tema renkleri ve yazı tipleri. Renkler HollyDem Tur logosundan alındı:
// turkuaz (#369fa2, yazı), güneş sarısı (#e9b53d, güneş). "petrol" turkuazın koyu tonu; koyu zeminlerde kullanılır.
// (Tailwind 4 bu dosyayı src/app/globals.css içindeki @config satırıyla okur.)
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        petrol: {
          DEFAULT: "#0b3d45",
          koyu: "#072a30",
          orta: "#11545d",
          acik: "#e6f4f4",
        },
        gunes: {
          DEFAULT: "#f2b632", // yalnızca dolgu ve süs; beyaz zeminde yazı için "koyu"yu kullanın
          koyu: "#8a5a00",
          acik: "#fff6dd",
        },
        turkuaz: {
          DEFAULT: "#2fa0a4", // logodaki turkuaz; ikon ve süs
          koyu: "#1a7377", // beyaz zeminde yazı için (yeterli kontrast)
        },
        zemin: "#f4f8f8",
        cizgi: "#dde8e8",
        metin: "#13262a",
        soluk: "#52666a",
        basari: "#1f8a5b",
      },
      fontFamily: {
        sans: ["var(--nf-govde)", "system-ui", "sans-serif"],
        baslik: ["var(--nf-baslik)", "var(--nf-govde)", "sans-serif"],
        dar: ["var(--nf-dar)", "var(--nf-baslik)", "sans-serif"],
      },
      maxWidth: {
        sayfa: "76rem",
      },
    },
  },
};

export default config;
