import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Üst klasörlerdeki başka package-lock.json dosyaları proje kökü sanılmasın
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
    localPatterns: [{ pathname: "/dosya/**" }, { pathname: "/hero/**" }, { pathname: "/logo/**" }, { pathname: "/ornek/**" }],
  },
  experimental: {
    // Fotoğraflar tarayıcıda küçültülüp gönderiliyor; birkaç galeri fotoğrafı için pay bırakıldı
    serverActions: { bodySizeLimit: "4mb" },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
