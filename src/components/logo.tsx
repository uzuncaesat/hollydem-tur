import Image from "next/image";
import logoRenkli from "../../public/logo/hollydem-tur.png";
import logoBeyaz from "../../public/logo/hollydem-tur-beyaz.png";

// HollyDem Tur logosu (Instagram profil fotoğrafından kırpıldı, 601x190 px).
// Vektör (SVG/PDF) dosyası gelince public/logo altındakilerle değiştirin.
export function Logo({ ters = false, className = "h-11 w-auto" }: { ters?: boolean; className?: string }) {
  return (
    <Image
      src={ters ? logoBeyaz : logoRenkli}
      alt="HollyDem Tur"
      priority={!ters}
      className={className}
      sizes="180px"
    />
  );
}
