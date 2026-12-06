import Image from "next/image";
import Link from "next/link";
import { Heart, LockKeyhole } from "lucide-react";
import { PaymentLogos } from "@/components/payment-logos";

const discoverLinks = [
  ["/produit", "La ceinture"],
  ["/comment-ca-marche", "Comment ça fonctionne"],
  ["/histoire", "Notre histoire"],
  ["/avis", "Avis clients"],
];
const supportLinks = [
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
  ["/suivi", "Suivi de commande"],
  ["/livraison", "Livraison"],
  ["/retours", "Retours"],
];
const legalLinks = [
  ["/mentions-legales", "Mentions légales"],
  ["/conditions-generales", "Conditions générales"],
  ["/confidentialite", "Confidentialité"],
  ["/cookies", "Cookies"],
];

export function SiteFooter() {
  return (
    <footer className="pbh-footer font-[family-name:var(--font-sans)]">
      <div className="pbh-footerTop">
        <div className="pbh-footerBrand">
          <Image src="/massseur/logovrai.png" alt="Princess Bloom" width={1928} height={815} sizes="180px" />
          <p className="leading-[1.85]">Votre douceur, votre liberté.</p>
          <Heart strokeWidth={1.1} aria-hidden="true" />
        </div>
        <div>
          <h2>Découvrir</h2>
          {discoverLinks.map(([href, text]) => <Link key={href} href={href}>{text}</Link>)}
        </div>
        <div>
          <h2>À votre écoute</h2>
          {supportLinks.map(([href, text]) => <Link key={href} href={href}>{text}</Link>)}
          <a href="https://wa.me/33756903853" className="pbh-whatsappLink">
            <Image src="/brand/whatsapp.svg" alt="" width={16} height={16} />
            SAV sur WhatsApp
          </a>
        </div>
        <div>
          <h2>En confiance</h2>
          {legalLinks.map(([href, text]) => <Link key={href} href={href}>{text}</Link>)}
        </div>
      </div>
      <PaymentLogos />
      <div className="pbh-footerBottom">
        <span>© Princess Bloom</span>
        <span><LockKeyhole size={13} aria-hidden="true" />Un moment de confiance, de douceur et de liberté.</span>
        <a href="#page-top">Retour en haut ↑</a>
      </div>
    </footer>
  );
}
