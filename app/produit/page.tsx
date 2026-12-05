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
import { ProductDemoVideo } from "@/components/product-demo-video";

const views = ["La ceinture Princess Bloom sur un satin rose", "La sangle ajustable et sa boucle", "Comparaison bouillotte et ceinture Princess Bloom", "La ceinture portée au quotidien", "La ceinture pendant un moment de lecture"];
const productParts = [
  { title: "Sangle et boucle", description: "Clipsez la boucle pour maintenir la ceinture autour de la taille.", left: "70%", top: "15%" },
  { title: "Réglage de la sangle", description: "Faites coulisser l’ajusteur pour adapter la longueur à votre taille.", left: "25%", top: "15%" },
  { title: "Boutons et écran", description: "Choisissez parmi 5 niveaux de chaleur et 4 modes de vibration.", left: "28%", top: "41%" },
  { title: "Zone chauffante", description: "La chaleur est diffusée au niveau du bas-ventre.", left: "53%", top: "64%" },
  { title: "Face intérieure textile", description: "Le revêtement en velours est orienté vers le corps, par-dessus un vêtement fin.", left: "53%", top: "82%" },
];

const heatSettings = "5 niveaux de chaleur de 32 à 65 °C";
const batteryLife = "Environ 3 h selon le niveau de chaleur et l’utilisation des vibrations";
const highlights = [
  ["Chaleur réglable", `${heatSettings}.`],
  ["Vibrations en option", "Activez-les indépendamment de la chaleur."],
  ["Sans fil", "Batterie rechargeable de 1 800 mAh, pour environ 3 heures d’utilisation selon les réglages."],
  ["Format léger", "Environ 142 g et 2,5 cm d’épaisseur pour la porter sous un pull ou une chemise ample."],
  ["Sangle ajustable", "Réglez la longueur de la ceinture pour l’adapter à votre tour de taille."],
  ["Contact doux", "Revêtement en velours sur la face tournée vers le corps."],
];
const specifications = [
  ["Contenu", "Ceinture chauffante, câble USB-C et notice illustrée (en anglais)"],
  ["Chaleur", heatSettings],
  ["Sangle", "Ajustable selon le tour de taille"],
  ["Massage", "Vibrations"],
  ["Batterie", "1 800 mAh"],
  ["Autonomie annoncée", batteryLife],
  ["Recharge", "Environ 2 h, USB-C, 5 V / 5 W"],
  ["Matériaux", "Boîtier ABS et revêtement en velours"],
  ["Dimensions du boîtier", "18,5 × 8 × 2,5 cm"],
  ["Poids", "Environ 142 g"],
  ["Coloris", "Rose"],
];

const questions = [
  { question: "Peut-on la porter discrètement au bureau ?", answer: "Son format léger et peu épais permet de la porter sous un pull ou une chemise ample." },
  { question: "Combien de temps dure la batterie ?", answer: `${batteryLife}.` },
  { question: "Peut-on la placer sur le bas du dos ?", answer: "Oui, tournez la ceinture pour placer le boîtier sur le bas du dos." },
  { question: "Peut-on utiliser la chaleur sans les vibrations ?", answer: "Oui, les deux fonctions sont indépendantes." },
  { question: "Comment l’entretenir ?", answer: "Éteignez-la, laissez-la refroidir et nettoyez le boîtier avec un chiffon légèrement humide. Ne l’immergez jamais." },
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
          <ul className="pb-features">{["Soulage efficacement les douleurs de règles", heatSettings, "Massage relaxant (4 modes de vibration)", "Confortable, légère et discrète", "Sangle ajustable selon le tour de taille"].map(text => <li key={text}><Check />{text}</li>)}</ul>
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
            <h3 className="mt-3 text-base font-semibold text-[#54192a]">Les points forts</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#493238]">
              {highlights.map(([label, detail]) => <li key={label}><strong>{label}.</strong> {detail}</li>)}
            </ul>
          </section>
        </section>
      </div>
      <div className="mx-auto mt-12 max-w-6xl space-y-14 pb-10 sm:mt-16 sm:space-y-20">
        <ProductDemoVideo />
        <ProductPhotoCarousel />
        <section className="overflow-hidden rounded-[2rem] border border-[#781735]/10 bg-white" aria-labelledby="product-specifications-title">
          <h2 id="product-specifications-title" className="px-5 pb-4 pt-6 text-center text-2xl font-semibold text-[#54192a] sm:pb-6 sm:pt-8 sm:text-3xl">
            Caractéristiques du produit
          </h2>
          <div className="grid items-start gap-5 px-4 pb-6 sm:px-7 md:grid-cols-2 md:gap-8 md:pb-8">
            <figure className="min-w-0">
              <div className="relative overflow-hidden rounded-2xl bg-[#fbe6eb]">
                <Image
                  src="/photos/product-exploded-view.webp"
                  alt="Vue éclatée de la ceinture Princess Bloom avec la sangle, le boîtier de commande, la zone chauffante et la face textile."
                  width={1200}
                  height={1200}
                  sizes="(max-width: 767px) 96vw, (max-width: 1200px) 48vw, 550px"
                  className="h-auto w-full"
                />
                {productParts.map(({ title, left, top }, index) => (
                  <span key={title} aria-hidden="true" style={{ left, top }} className="absolute grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white bg-[#781735] text-xs font-bold text-white shadow-sm sm:size-8 sm:text-sm">
                    {index + 1}
                  </span>
                ))}
              </div>
              <figcaption className="mt-2 text-center text-xs text-[#493238]">
                Vue éclatée illustrative. La couche interne est représentée de façon schématique.
              </figcaption>
            </figure>
            <div className="min-w-0 md:self-center">
              <ol className="space-y-2.5">
                {productParts.map(({ title, description }, index) => (
                  <li key={title} className="flex items-start gap-3 rounded-xl bg-[#fff3f5] px-3 py-2.5">
                    <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[#781735] text-xs font-bold text-white">{index + 1}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#54192a]">{title}</h3>
                      <p className="mt-0.5 text-sm leading-5 text-[#493238]">{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-sm text-[#493238]">Minuteur de 15 ou 30 minutes</p>
            </div>
          </div>
          <dl className="mx-4 mb-6 grid gap-px overflow-hidden rounded-xl border border-[#781735]/10 bg-[#781735]/10 sm:mx-7 sm:grid-cols-2">
            {specifications.map(([label, value]) => (
              <div key={label} className="bg-white px-4 py-3 text-sm text-[#493238]">
                <dt className="font-semibold text-[#54192a]">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-[#781735]/10 bg-white p-5" aria-labelledby="product-setup-title">
            <h2 id="product-setup-title" className="text-xl font-semibold text-[#54192a]">Prise en main</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#493238]">
              <li>Rechargez la ceinture avec le câble USB-C fourni et une alimentation USB classique 5 V. N’utilisez pas de chargeur rapide.</li>
              <li>Placez-la autour de la taille, par-dessus un vêtement fin, avec le boîtier sur le ventre ou le bas du dos.</li>
              <li>Allumez-la et commencez par le niveau de chaleur le plus bas.</li>
              <li>Activez les vibrations si vous le souhaitez, ou utilisez la chaleur seule.</li>
            </ol>
          </section>
          <section className="rounded-2xl border border-[#781735]/10 bg-white p-5" aria-labelledby="product-precautions-title">
            <h2 id="product-precautions-title" className="text-xl font-semibold text-[#54192a]">Précautions d’emploi</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#493238]">
              <li>Commencez au niveau le plus bas et limitez chaque séance à 30 minutes. Arrêtez plus tôt si la chaleur devient inconfortable.</li>
              <li>Portez la ceinture par-dessus un vêtement fin.</li>
              <li>Éteignez-la avant de vous endormir et n’utilisez pas la ceinture pendant la recharge.</li>
              <li>N’utilisez pas l’appareil dans un environnement humide.</li>
              <li>Utilisez uniquement une alimentation USB classique 5 V.</li>
            </ul>
          </section>
        </div>

        <section className="pb-questions" aria-labelledby="product-faq-title">
          <h2 id="product-faq-title"><Sparkles />Questions fréquentes</h2>
          <div className="pb-question-grid">
            {questions.map(({ question, answer }, index) => (
              <div key={question}>
                <button type="button" aria-expanded={openQuestion === index} aria-controls={`answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>
                  <CircleHelp />{question}
                </button>
                <p id={`answer-${index}`} hidden={openQuestion !== index}>{answer}</p>
              </div>
            ))}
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
