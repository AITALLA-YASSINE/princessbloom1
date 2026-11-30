import type { MetadataRoute } from "next";

const publicPages = ["/", "/produit", "/comment-ca-marche", "/histoire", "/avis", "/faq", "/contact", "/livraison", "/retours"];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPages.map(path => ({ url: new URL(path, "https://princessbloom.fr").href }));
}
