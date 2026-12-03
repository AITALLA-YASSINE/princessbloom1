"use client";

import { useState } from "react";
import "./carousel.css";
import Image from "next/image";
import Link from "next/link";
import { ComparisonTable } from "@/components/comparison-table";
import { CustomerRating } from "@/components/customer-rating";
import { CustomerReviewCarousel } from "@/components/customer-review-carousel";
import { ArrowRight, Check, ChevronLeft, ChevronRight, CircleHelp, Feather, Flower2, LockKeyhole, ShoppingBag, Sparkles, Truck, Waves } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { MAX_CART_QUANTITY } from "@/lib/shopify-checkout";
import { product } from "@/lib/site-data";
import { PaymentLogos } from "@/components/payment-logos";
import { ProductPhotoCarousel } from "@/components/product-photo-carousel";

const views = ["La ceinture Princess Bloom sur un satin rose", "La sangle ajustable et sa boucle", "Comparaison bouillotte et ceinture Princess Bloom", "La ceinture portée au quotidien", "La ceinture pendant un moment de lecture"];
const questions = [
  { question: "Elle chauffe jusqu’à combien ?", answer: "La chaleur se règle sur 5 niveaux. Consultez la notice pour les températures exactes et commencez toujours par le niveau le plus doux." },
  { question: "Est-ce sans fil ?", answer: "Oui, la ceinture s’utilise sans fil après recharge avec son câble USB." },
  { question: "Est-ce confortable à porter ?", answer: "Sa sangle ajustable permet de l’adapter à votre taille. Légère et discrète, elle accompagne vos mouvements au quotidien." },
  { question: "Comment la nettoyer ?", answer: "Éteignez et débranchez la ceinture, puis nettoyez-la avec un chiffon légèrement humide. Ne la plongez pas dans l’eau." },
];
function ProductVisual({ view = 0, className = "" }: { view?: number; className?: string }) {
  return <div role="img" aria-label={views[view] ?? "Pochette, câble USB et poche de gel roses"} className={`pb-visual pb-view-${view} ${className}`} />;
}

export default function ProductPage() {
  const { addToCart, cart } = useStore();
  const canAdd = (cart.find(item => item.id === product.id)?.quantity ?? 0) < MAX_CART_QUANTITY;
  const [activeImage, setActiveImage] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);
  const price = product.price;
  function changeImage(direction: number) {
    setActiveImage(current => (current + direction + views.length) % views.length);
  }
  function handleAddToCart() {
    addToCart({ id: product.id, name: product.name, price, quantity: 1, image: "/photos/product-hero-square.webp" });
  }
  return (
    <main className="pb-product">
      <div className="pb-product-inner">
        <section className="pb-gallery" aria-label="Photos du produit" aria-roledescription="carrousel" onKeyDown={event => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); changeImage(event.key === "ArrowRight" ? 1 : -1); } }}>
          <div className="pb-gallery-label"><span className="pb-bestseller">Best-seller</span></div>
          <div className="pb-hero-row">
            <div className={`pb-hero pb-hero-view-${activeImage}`}><ProductVisual key={activeImage} view={activeImage} /></div>
            <div className="pb-benefit-icons">
              <div><span><Waves /></span><strong>Chaleur<br />personnalisable</strong></div>
              <div><span><Flower2 /></span><strong>Massage<br />relaxant</strong></div>
              <div><span><Feather /></span><strong>Discrétion<br />au quotidien</strong></div>
            </div>
          </div>
          <div className="pb-gallery-controls">
            <button type="button" className="pb-gallery-arrow" aria-label="Photo précédente" onClick={() => changeImage(-1)}><ChevronLeft /></button>
            <div className="pb-thumbnails">{views.map((label, index) => <button key={label} type="button" onClick={() => setActiveImage(index)} aria-label={label} aria-pressed={activeImage === index} className={activeImage === index ? "is-active" : ""}><ProductVisual view={index} /></button>)}</div>
            <button type="button" className="pb-gallery-arrow" aria-label="Photo suivante" onClick={() => changeImage(1)}><ChevronRight /></button>
          </div>
        </section>
        <section className="pb-details min-w-0" aria-label="Choisir votre ceinture">
          <div className="pb-reviews"><CustomerRating href="#avis-clients" showCommunity /></div>
          <h1>Ceinture Menstruelle Chauffante pour les règles douloureuses<br className="pb-title-break" /> Princess Bloom</h1>
          <div className="pb-price"><strong>{price.toFixed(2).replace(".", ",")} €</strong></div>
          <ul className="pb-features">{["Soulage efficacement les douleurs de règles", "Chaleur douce et réglable (5 niveaux)", "Massage relaxant (4 modes de vibration)", "Confortable, légère et discrète"].map(text => <li key={text}><Check />{text}</li>)}</ul>
          <button type="button" className="pb-add" onClick={handleAddToCart} disabled={!canAdd}><ShoppingBag />Ajouter au panier<ArrowRight /></button>
          <div className="mb-5 mt-3 rounded-2xl border border-[#781735]/20 bg-white p-3 sm:p-4">
            <div className="grid gap-3 min-[400px]:grid-cols-[minmax(0,1fr)_auto] min-[400px]:items-center">
              <Link href="/livraison" className="flex items-start gap-3 rounded-xl bg-[#fbe6eb] p-3 text-[#54192a] hover:bg-[#f7d8e2]">
                <Truck aria-hidden="true" className="mt-0.5 size-6 shrink-0" />
                <span>
                  <strong className="block text-base font-bold">Livraison gratuite</strong>
                  <span className="mt-1 block text-sm leading-5">Colis expédié le jour de la commande</span>
                  <span className="block text-sm font-semibold leading-5">Livraison en 3 à 5 jours ouvrés</span>
                </span>
              </Link>
              <strong className="flex items-center gap-2 text-sm text-[#54192a]">
                <LockKeyhole aria-hidden="true" className="size-5 shrink-0" /> Paiement sécurisé
              </strong>
            </div>
            <PaymentLogos />
          </div>
          <section className="pb-questions"><h2><Sparkles />Une question sur cette ceinture ?</h2><div className="pb-question-grid">{questions.map(({question, answer}, i) => <div key={question}><button aria-expanded={openQuestion === i} aria-controls={`answer-${i}`} onClick={() => setOpenQuestion(openQuestion === i ? null : i)}><CircleHelp />{question}</button>{openQuestion === i && <p id={`answer-${i}`}>{answer}</p>}</div>)}</div></section>
          <CustomerReviewCarousel />
          <section className="mt-5 rounded-[1.75rem] border border-[#781735]/10 bg-[#fff3f5] p-4 sm:p-5" aria-labelledby="customer-video-title">
            <h2 id="customer-video-title" className="text-xl font-semibold text-[#54192a]">Retours de nos clientes</h2>
            <p className="mb-4 mt-2 text-sm leading-relaxed text-[#493238]">
              Je vous ai mis quelques messages de clientes qui ont acheté la ceinture Princess Bloom. Il y en a d’autres, mais la vidéo serait trop longue si je les mettais tous. Bonne écoute !
            </p>
            <video
              aria-labelledby="customer-video-title"
              className="aspect-video h-auto w-full rounded-2xl bg-[#fbe6eb]"
              width={1280}
              height={720}
              poster="/videos/retours-clientes.webp"
              controls
              preload="none"
              playsInline
            >
              <source src="/videos/retours-clientes.v2.mp4" type="video/mp4" />
              <a href="/videos/retours-clientes.v2.mp4">Télécharger la vidéo des retours clientes</a>
            </video>
          </section>
          <section className="mt-5 rounded-2xl border border-[#781735]/10 bg-white/70 p-4 sm:p-5" aria-labelledby="product-description-title">
            <h2 id="product-description-title" className="text-lg font-semibold text-[#54192a]">Description du produit</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#493238]">
              La ceinture menstruelle chauffante Princess Bloom se porte autour du bas-ventre. Ajustez la sangle, puis choisissez le niveau de chaleur et le mode de vibration qui vous conviennent. Rechargeable par USB, elle s’utilise sans fil pour garder les mains libres.
            </p>
          </section>
        </section>
      </div>
      <div className="mx-auto mt-12 max-w-6xl space-y-14 pb-10 sm:mt-16 sm:space-y-20">
        <ProductPhotoCarousel />
        <section className="grid items-center overflow-hidden rounded-[2rem] border border-[#781735]/10 bg-white md:grid-cols-2" aria-labelledby="product-specifications-title">
          <Image
            src="/photos/product-specifications.webp"
            alt="Ceinture chauffante Princess Bloom rose, vue de face avec sa sangle ajustable"
            width={1100}
            height={1100}
            sizes="(max-width: 767px) 96vw, (max-width: 1200px) 48vw, 576px"
            className="aspect-[4/3] w-full object-cover md:aspect-square"
          />
          <div className="p-6 sm:p-10">
            <h2 id="product-specifications-title" className="text-2xl font-semibold text-[#54192a] sm:text-3xl">Caractéristiques de votre ceinture</h2>
            <p className="mt-3 leading-relaxed text-[#493238]">Choisissez votre niveau de chaleur et votre mode de vibration. La sangle maintient la ceinture en place et vous garde les mains libres.</p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {[...product.features, "Recharge USB, utilisation sans fil"].map(feature => (
                <li key={feature} className="flex items-center gap-2 rounded-xl bg-[#fff3f5] px-3 py-2.5 text-sm font-medium text-[#54192a]">
                  <Check aria-hidden="true" className="size-4 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-5xl" aria-labelledby="product-comparison-title">
          <h2 id="product-comparison-title" className="mb-5 text-center text-2xl font-semibold text-[#54192a] sm:text-3xl">Comment Princess Bloom se compare</h2>
          <ComparisonTable />
        </section>

        <section className="rounded-[2rem] bg-[#fbe6eb] px-6 py-9 text-center sm:px-10" aria-labelledby="product-final-title">
          <h2 id="product-final-title" className="text-2xl font-semibold text-[#54192a] sm:text-3xl">Votre chaleur, à votre rythme</h2>
          <p className="mx-auto mt-3 max-w-lg text-[#493238]">À la maison ou au bureau, ajustez la ceinture et profitez d’un moment de confort en gardant les mains libres.</p>
          <div className="mx-auto mt-6 max-w-sm">
            <button type="button" className="pb-add" onClick={handleAddToCart} disabled={!canAdd}>
              <ShoppingBag aria-hidden="true" />Ajouter au panier<ArrowRight aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
      <div className="pb-sticky-cart"><div className="pb-sticky-summary"><ProductVisual /><span><strong>Ceinture Menstruelle Chauffante pour les règles douloureuses</strong><b>{price.toFixed(2).replace(".", ",")} €</b></span></div><button type="button" className="pb-add" onClick={handleAddToCart} disabled={!canAdd}>Ajouter au panier<ArrowRight /></button></div>
    </main>
  );
}
