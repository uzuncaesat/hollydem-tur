import { NextResponse, type NextRequest } from "next/server";

// /yonetim altına oturum çerezi olmadan gelenleri giriş sayfasına yollar.
// Bu yalnızca ön kapı: çerezin imzası ve yöneticinin varlığı her sayfa ve server action'da
// yoneticiGerekli() ile ayrıca doğrulanır (src/lib/oturum.ts).
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === "/yonetim/giris") return NextResponse.next();
  if (req.cookies.has("hd_oturum")) return NextResponse.next();
  return NextResponse.redirect(new URL("/yonetim/giris", req.url));
}

export const config = { matcher: ["/yonetim/:path*"] };
