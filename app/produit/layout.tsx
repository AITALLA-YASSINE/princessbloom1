import type { Metadata } from "next";
import { product } from "@/lib/site-data";

const productPath = "/produit";
const productUrl = "https://princessbloom.fr/produit";
const imagePath = "/photos/product-hero-square.webp";
const title = "Ceinture menstruelle chauffante | Princess Bloom";
const description = "Découvrez la ceinture menstruelle chauffante Princess Bloom : 5 niveaux de chaleur, 4 modes de vibration et une sangle ajustable.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: productPath },
  openGraph: {
    type: "website",
    siteName: "Princess Bloom",
    locale: "fr_FR",
    url: productPath,
    title,
    description,
    images: [{ url: imagePath, alt: "Ceinture menstruelle chauffante Princess Bloom rose" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [imagePath] },
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description,
  image: new URL(imagePath, productUrl).href,
  brand: { "@type": "Brand", name: "Princess Bloom" },
  offers: {
    "@type": "Offer",
    url: productUrl,
    price: product.price.toFixed(2),
    priceCurrency: "EUR",
  },
};

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}
