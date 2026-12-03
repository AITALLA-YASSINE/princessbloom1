"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CustomerRating } from "@/components/customer-rating";
import { CustomerReviews } from "@/components/customer-reviews";
import { useStore } from "@/components/store-provider";

import { getShopifyCheckoutUrl, MAX_CART_QUANTITY } from "@/lib/shopify-checkout";

export default function CartPage() {
  const { cart, subtotal, checkoutPending, startCheckout, updateQuantity, removeFromCart, setPromoCode, promoCode } = useStore();
  const checkoutUrl = getShopifyCheckoutUrl(cart, promoCode);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl text-[#493238]">Votre panier</h1>
      <div className="mt-3"><CustomerRating /></div>

      {cart.length === 0 ? (
        <div className="mt-8 rounded-[2rem] border border-dashed border-[#493238]/20 bg-[#f5ece9] p-10 text-center">
          <p className="text-xl text-[#493238]">Votre panier est vide pour le moment.</p>
          <Link href="/produit" className="mt-6 inline-flex rounded-full bg-[#b77b8c] px-6 py-3 text-sm font-medium text-white">
            Découvrir la ceinture
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-[1.75rem] border border-[#493238]/10 bg-[#fffaf8] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-[1.25rem]">
                    <Image
                      src={item.image ?? "/photos/product-hero-square.webp"}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-[#493238]">{item.name}</p>
                    <p className="text-sm text-[#493238]/70">{item.price.toFixed(2)} €</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 rounded-full border border-[#493238]/10 bg-white px-3 py-2">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Diminuer">
                      <Minus className="h-4 w-4 text-[#493238]" />
                    </button>
                    <span className="min-w-5 text-center text-sm font-medium text-[#493238]">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Augmenter" disabled={item.quantity >= MAX_CART_QUANTITY}>
                      <Plus className="h-4 w-4 text-[#493238]" />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-[#b77b8c]">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="rounded-[2rem] border border-[#493238]/10 bg-[#f5ece9] p-6">
            <h2 className="text-xl font-semibold text-[#493238]">Récapitulatif</h2>
            <div className="mt-5 space-y-3 text-sm text-[#493238]/75">
              <div className="flex justify-between"><span>Sous-total</span><span>{subtotal.toFixed(2)} €</span></div>
              <div className="flex justify-between"><span>Livraison</span><span>Offerte</span></div>
            </div>

            <div className="mt-5 rounded-[1.25rem] bg-white p-3">
              <label htmlFor="cart-promo" className="text-xs uppercase tracking-[0.12em] text-[#493238]/60">Code promo</label>
              <input
                id="cart-promo"
                value={promoCode}
                onChange={(event) => setPromoCode(event.target.value)}
                placeholder="Votre code"
                className="mt-2 w-full rounded-full border border-[#493238]/10 px-4 py-2 text-sm outline-none focus:border-[#b77b8c]"
              />
            </div>

            <div className="mt-5 border-t border-[#493238]/10 pt-4 text-lg font-semibold text-[#493238] flex justify-between">
              <span>Total</span>
              <span>{subtotal.toFixed(2).replace(".", ",")} €</span>
            </div>

            <button type="button" disabled={!checkoutUrl || checkoutPending} onClick={() => startCheckout(checkoutUrl)} className="mt-6 inline-flex w-full justify-center rounded-full bg-[#b77b8c] px-6 py-3 text-sm font-medium text-white">
              Passer au paiement
            </button>
            {!checkoutUrl && <p className="mt-2 text-sm">Retirez les articles indisponibles pour continuer.</p>}
          </aside>
        </div>
      )}
      <section className="mt-10" aria-labelledby="cart-reviews-title">
        <h2 id="cart-reviews-title" className="mb-5 text-2xl font-semibold text-[#493238]">Avis clients</h2>
        <CustomerReviews />
      </section>
    </main>
  );
}
