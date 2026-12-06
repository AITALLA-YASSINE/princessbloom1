import type { Metadata } from "next";
import { Headset, Truck } from "lucide-react";
import { Fragment } from "react";
import localFont from "next/font/local";
import "./globals.css";
import "./home-premium.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CartDrawer } from "@/components/cart-drawer";
import { StoreProvider } from "@/components/store-provider";

const display = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  variable: "--font-display",
  weight: "400 700",
  style: "normal",
  display: "swap",
  fallback: ["Times New Roman"],
});

const sans = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-sans",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["Arial"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://princessbloom.fr"),
  title: "Princess Bloom | Votre bien-être discret",
  description:
    "Boutique premium Princess Bloom — Ceinture Menstruelle Chauffante pour les règles douloureuses pensée pour accompagner vos journées avec douceur.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable} h-full`}>
      <body className="min-h-screen bg-[#F9F0EC] text-[#493238] antialiased">
        <StoreProvider>
          <div id="page-top" className="shipping-banner pbh-promo">
            <span className="sr-only">Livraison offerte. Service client réactif.</span>
            <div className="pbh-marqueeTrack pbh-promoTrack" aria-hidden="true">
              {[0, 1].map(group => (
                <div key={group} className="pbh-marqueeGroup pbh-promoGroup">
                  {[0, 1].map(item => (
                    <Fragment key={item}>
                      <span className="pbh-promoItem"><Truck size={14} />Livraison offerte</span>
                      <span className="pbh-promoItem"><Headset size={14} />Service client réactif</span>
                    </Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <SiteHeader />
          <div className="min-h-[calc(100vh-13rem)]">{children}</div>
          <SiteFooter />
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
