import Link from "next/link";

export default function ShippingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl text-[#493238]">Livraison</h1>
      <p className="mt-5 text-[#493238]">La livraison est gratuite. Le colis est expédié le jour de la commande et le délai de livraison estimé est de 3 à 5 jours ouvrés.</p>
      <Link href="/produit" className="mt-6 inline-flex rounded-full bg-[#b77b8c] px-6 py-3 text-sm font-medium text-white">Découvrir la ceinture</Link>
    </main>
  );
}
