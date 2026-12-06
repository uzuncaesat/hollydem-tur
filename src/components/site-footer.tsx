import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./logo";
import { WhatsAppIkon } from "./whatsapp";
import { KATEGORILER, site } from "@/lib/site";

function InstagramIkon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-petrol-koyu text-[15px] text-white/70">
      <div className="mx-auto grid max-w-sayfa gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo ters className="h-14 w-auto self-start" />
          <p className="max-w-xs leading-relaxed">{site.aciklama}</p>
          <p className="text-[13.5px] font-semibold text-white/55">{site.belgeNo}</p>
        </div>

        <nav aria-label="Turlar" className="flex flex-col gap-3">
          <p className="font-baslik text-[16px] font-bold text-white">Turlar</p>
          {KATEGORILER.map((k) => (
            <Link key={k.kod} href={`/?kategori=${k.slug}#turlar`} className="hover:text-white">
              {k.menuAd}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-4">
          <p className="font-baslik text-[16px] font-bold text-white">İletişim</p>
          <p className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gunes" aria-hidden="true" />
            {site.adres}
          </p>
          <a href={`tel:${site.telefonHref}`} className="flex gap-3 hover:text-white">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gunes" aria-hidden="true" />
            <span className="rakam">{site.telefon}</span>
          </a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
            <WhatsAppIkon className="mt-0.5 h-5 w-5 shrink-0 text-gunes" />
            <span className="rakam">{site.whatsappGorunen}</span>
          </a>
          <a href={`mailto:${site.eposta}`} className="flex gap-3 hover:text-white">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gunes" aria-hidden="true" />
            {site.eposta}
          </a>
        </div>

        <div className="flex flex-col gap-4">
          <p className="font-baslik text-[16px] font-bold text-white">Sosyal Medya</p>
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 font-semibold text-white transition-colors hover:bg-white/15"
          >
            <InstagramIkon className="h-5 w-5" /> Instagram
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-sayfa flex-col gap-2 px-5 py-6 text-[13.5px] text-white/45 sm:flex-row sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {site.unvan}. Tüm hakları saklıdır.
          </p>
          <Link href="/kvkk" className="hover:text-white">
            KVKK Aydınlatma Metni
          </Link>
        </div>
      </div>
    </footer>
  );
}
