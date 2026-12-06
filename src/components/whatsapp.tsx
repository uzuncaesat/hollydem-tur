import { site } from "@/lib/site";

export function whatsappLink(mesaj = "Merhaba, turlarınız hakkında bilgi almak istiyorum.") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mesaj)}`;
}

export function WhatsAppIkon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.36A9.94 9.94 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.08.8.82-3-.2-.31a8.22 8.22 0 1 1 6.94 3.83Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.96-.15.17-.29.19-.54.06-.25-.12-1.04-.38-1.98-1.22a7.4 7.4 0 0 1-1.37-1.7c-.14-.25 0-.38.11-.5.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.66.31c-.23.25-.86.85-.86 2.06 0 1.22.88 2.4 1 2.56.13.17 1.74 2.66 4.22 3.73.59.25 1.05.4 1.4.52.6.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

/** Sağ altta sabit WhatsApp butonu */
export function WhatsAppButon() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp üzerinden yazın"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#1fa855] p-3.5 text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIkon className="h-7 w-7" />
      <span className="hidden pr-1 text-[15px] font-bold sm:group-hover:inline">WhatsApp</span>
    </a>
  );
}
