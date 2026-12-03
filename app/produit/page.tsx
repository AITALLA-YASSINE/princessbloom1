"use client";

import { useState } from "react";
import "./carousel.css";
import Link from "next/link";
import { CustomerRating } from "@/components/customer-rating";
import { CustomerReviews } from "@/components/customer-reviews";
import { ArrowRight, Check, ChevronLeft, ChevronRight, CircleHelp, Feather, Flower2, LockKeyhole, ShoppingBag, Sparkles, Truck, Waves } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { MAX_CART_QUANTITY } from "@/lib/shopify-checkout";
import { product } from "@/lib/site-data";
import { PaymentLogos } from "@/components/payment-logos";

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
        <section className="pb-details" aria-label="Choisir votre ceinture">
          <div className="pb-reviews"><CustomerRating showCommunity /></div>
          <h1>Ceinture Menstruelle Chauffante pour les règles douloureuses<br className="pb-title-break" /> Princess Bloom</h1>
          <div className="pb-price"><strong>{price.toFixed(2).replace(".", ",")} €</strong></div>
          <ul className="pb-features">{["Soulage efficacement les douleurs de règles", "Chaleur douce et réglable (5 niveaux)", "Massage relaxant (4 modes de vibration)", "Confortable, légère et discrète"].map(text => <li key={text}><Check />{text}</li>)}</ul>
          <button type="button" className="pb-add" onClick={handleAddToCart} disabled={!canAdd}><ShoppingBag />Ajouter au panier<ArrowRight /></button>
          <div className="pb-payment"><strong><LockKeyhole /> Paiement sécurisé</strong><PaymentLogos /></div>
          <section className="pb-questions"><h2><Sparkles />Une question sur cette ceinture ?</h2><div className="pb-question-grid">{questions.map(({question, answer}, i) => <div key={question}><button aria-expanded={openQuestion === i} aria-controls={`answer-${i}`} onClick={() => setOpenQuestion(openQuestion === i ? null : i)}><CircleHelp />{question}</button>{openQuestion === i && <p id={`answer-${i}`}>{answer}</p>}</div>)}</div></section>
          <Link className="pb-shipping" href="/livraison"><Truck /><span><strong>Livraison en 3 à 5 jours ouvrés</strong></span></Link>
        </section>
      </div>
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8" aria-labelledby="product-reviews-title">
        <h2 id="product-reviews-title" className="mb-5 text-2xl font-semibold text-[#493238]">Avis clients</h2>
        <CustomerReviews />
      </section>
      <div className="pb-sticky-cart"><div className="pb-sticky-summary"><ProductVisual /><span><strong>Ceinture Menstruelle Chauffante pour les règles douloureuses</strong><b>{price.toFixed(2).replace(".", ",")} €</b></span></div><button type="button" className="pb-add" onClick={handleAddToCart} disabled={!canAdd}>Ajouter au panier<ArrowRight /></button></div>
    </main>
  );
}
