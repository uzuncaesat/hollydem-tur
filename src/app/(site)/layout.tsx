import { SiteNavbar } from "@/components/site-navbar";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButon } from "@/components/whatsapp";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold">
        İçeriğe geç
      </a>
      <SiteNavbar />
      <main id="icerik">{children}</main>
      <SiteFooter />
      <WhatsAppButon />
    </>
  );
}
