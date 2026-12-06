import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { jwtVerify, SignJWT } from "jose";
import { prisma } from "./prisma";

// Yönetim paneli oturumu: imzalı (HS256) JWT, httpOnly çerezde. Gizli anahtar: OTURUM_SECRET.

export const OTURUM_CEREZI = "hd_oturum";
const SURE_SN = 60 * 60 * 12; // 12 saat

export function anahtar() {
  const s = process.env.OTURUM_SECRET;
  if (!s || s.length < 32) throw new Error("OTURUM_SECRET tanımlı değil ya da 32 karakterden kısa");
  return new TextEncoder().encode(s);
}

export type Oturum = { id: string; email: string; ad: string };

export async function oturumAc(y: Oturum) {
  const jeton = await new SignJWT({ email: y.email, ad: y.ad })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(y.id)
    .setIssuedAt()
    .setExpirationTime(`${SURE_SN}s`)
    .sign(anahtar());
  (await cookies()).set(OTURUM_CEREZI, jeton, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SURE_SN,
  });
}

export async function oturumKapat() {
  (await cookies()).delete(OTURUM_CEREZI);
}

export async function oturumOku(): Promise<Oturum | null> {
  const jeton = (await cookies()).get(OTURUM_CEREZI)?.value;
  if (!jeton) return null;
  try {
    const { payload } = await jwtVerify(jeton, anahtar(), { algorithms: ["HS256"] });
    if (!payload.sub) return null;
    // Yönetici silindiyse eski çerez geçersiz olsun
    const y = await prisma.yonetici.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, ad: true } });
    return y;
  } catch {
    return null;
  }
}

/** Yönetim sayfaları ve server action'lar için: oturum yoksa giriş sayfasına */
export async function yoneticiGerekli() {
  const o = await oturumOku();
  if (!o) redirect("/yonetim/giris");
  return o;
}
