import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "KVKK Aydınlatma Metni", alternates: { canonical: "/kvkk" } };

// ÖRNEK metin: firmanın hukuk danışmanına onaylatılmalıdır.
export default function Kvkk() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <h1 className="text-[32px] font-extrabold text-metin sm:text-[40px]">KVKK Aydınlatma Metni</h1>
      <div className="mt-8 flex flex-col gap-5 text-[16.5px] leading-relaxed text-metin/85">
        <p>
          {site.unvan} (&quot;HollyDem Tur&quot;) olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu sıfatıyla
          kişisel verilerinizi aşağıda açıklanan şekilde işliyoruz.
        </p>
        <h2 className="text-[20px] font-bold text-metin">İşlenen veriler ve amaç</h2>
        <p>
          Rezervasyon için WhatsApp, telefon veya e-posta yoluyla paylaştığınız ad-soyad, telefon numarası, kişi sayısı ve gerekli hâllerde
          kimlik bilgileriniz; tur kaydının yapılması, yolcu listesinin oluşturulması, sigorta ve yasal yükümlülüklerin yerine getirilmesi
          amacıyla işlenir.
        </p>
        <h2 className="text-[20px] font-bold text-metin">Aktarım</h2>
        <p>
          Verileriniz yalnızca turun gerçekleştirilmesi için gerekli olduğu ölçüde konaklama tesisleri, sigorta şirketleri ve yasal olarak
          yetkili kamu kurumlarıyla paylaşılır.
        </p>
        <h2 className="text-[20px] font-bold text-metin">Haklarınız</h2>
        <p>
          Kanunun 11. maddesi uyarınca verilerinize ilişkin bilgi talep etme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz.
          Başvurularınızı <a href={`mailto:${site.eposta}`} className="font-semibold text-turkuaz-koyu underline">{site.eposta}</a> adresine
          iletebilirsiniz.
        </p>
        <p className="text-[14px] text-soluk">Bu sitede çerez ile takip veya reklam amaçlı analiz yapılmamaktadır.</p>
      </div>
    </div>
  );
}
