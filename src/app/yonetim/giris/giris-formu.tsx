"use client";

import { useActionState } from "react";
import { LoaderCircle } from "lucide-react";
import { girisYap, type GirisDurumu } from "../actions";

export function GirisFormu() {
  const [durum, eylem, bekliyor] = useActionState<GirisDurumu, FormData>(girisYap, {});
  const alan = "h-12 w-full rounded-xl border-2 border-cizgi px-4 text-[16px] outline-none focus:border-turkuaz";
  return (
    <form action={eylem} className="mt-7 flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-[14.5px] font-semibold text-metin">
        E-posta
        <input name="email" type="email" autoComplete="username" required defaultValue={durum.email} className={alan} />
      </label>
      <label className="flex flex-col gap-1.5 text-[14.5px] font-semibold text-metin">
        Şifre
        <input name="sifre" type="password" autoComplete="current-password" required autoFocus={!!durum.email} className={alan} />
      </label>
      {durum.hata ? (
        <p role="alert" className="rounded-lg bg-[#fdecec] px-3 py-2 text-[14.5px] font-semibold text-[#a12a31]">
          {durum.hata}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={bekliyor}
        className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-petrol text-[16px] font-bold text-white transition-colors hover:bg-petrol-orta disabled:opacity-70"
      >
        {bekliyor ? <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" /> : null}
        Giriş yap
      </button>
    </form>
  );
}
