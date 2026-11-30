"use client";

import { useState } from "react";
import "./carousel.css";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, CircleHelp, Feather, Flower2, LockKeyhole, ShoppingBag, Sparkles, Star, Truck, UserRound, Waves } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { getShopifyCheckoutUrl, MAX_CART_QUANTITY } from "@/lib/shopify-checkout";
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
  const { addToCart, cart, checkoutPending, startCheckout } = useStore();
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
          <div className="pb-reviews"><Link href="/avis" className="pb-rating"><span>{Array.from({ length: 5 }, (_, i) => <Star key={i} />)}</span><span><b>4,9/5</b> (1 327 avis vérifiés)</span></Link><span className="pb-community"><UserRound /><b>+2 500 femmes soulagées</b></span></div>
          <h1>Ceinture Menstruelle Chauffante pour les règles douloureuses<br className="pb-title-break" /> Princess Bloom</h1>
          <div className="pb-price"><strong>{price.toFixed(2).replace(".", ",")} €</strong></div>
          <ul className="pb-features">{["Soulage efficacement les douleurs de règles", "Chaleur douce et réglable (5 niveaux)", "Massage relaxant (4 modes de vibration)", "Confortable, légère et discrète"].map(text => <li key={text}><Check />{text}</li>)}</ul>
          <button type="button" className="pb-add" onClick={handleAddToCart} disabled={!canAdd}><ShoppingBag />Ajouter au panier<ArrowRight /></button>
          <div className="mt-2"><button type="button" className="pb-add" disabled={checkoutPending} onClick={() => startCheckout(getShopifyCheckoutUrl([{ id: product.id, quantity: 1 }]))}>Acheter maintenant<ArrowRight /></button></div>
          <div className="pb-payment"><strong><LockKeyhole /> Paiement sécurisé</strong><PaymentLogos /></div>
          <section className="pb-questions"><h2><Sparkles />Une question sur cette ceinture ?</h2><div className="pb-question-grid">{questions.map(({question, answer}, i) => <div key={question}><button aria-expanded={openQuestion === i} aria-controls={`answer-${i}`} onClick={() => setOpenQuestion(openQuestion === i ? null : i)}><CircleHelp />{question}</button>{openQuestion === i && <p id={`answer-${i}`}>{answer}</p>}</div>)}</div></section>
          <Link className="pb-shipping" href="/livraison"><Truck /><span><strong>Livraison en 5 à 10 jours ouvrés</strong><small>Préparée et expédiée sous 48 h, avec un suivi de commande.</small></span></Link>
        </section>
      </div>
      <div className="pb-sticky-cart"><div className="pb-sticky-summary"><ProductVisual /><span><strong>Ceinture Menstruelle Chauffante pour les règles douloureuses</strong><b>{price.toFixed(2).replace(".", ",")} €</b></span></div><button type="button" className="pb-add" onClick={handleAddToCart} disabled={!canAdd}>Ajouter au panier<ArrowRight /></button></div>
    </main>
  );
}
