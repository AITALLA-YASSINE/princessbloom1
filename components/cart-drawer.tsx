"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowRight, Check, LockKeyhole, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { CustomerRating } from "@/components/customer-rating";
import { getShopifyCheckoutUrl, MAX_CART_QUANTITY } from "@/lib/shopify-checkout";
import "./cart-drawer.css";

const euros = (value: number) => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);

export function CartDrawer() {
  const { cart, subtotal, promoCode, checkoutPending, startCheckout, itemCount, cartDrawerOpen, closeCartDrawer, updateQuantity, removeFromCart } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const checkoutUrl = getShopifyCheckoutUrl(cart, promoCode);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!cartDrawerOpen) {
      dialog.close();
      return;
    }
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, [cartDrawerOpen]);

  return (
    <dialog ref={dialogRef} className="cart-drawer cart-drawer-sliding" aria-labelledby="cart-drawer-title" onCancel={event => { event.preventDefault(); closeCartDrawer(); }} onClick={event => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeCartDrawer(); } }}>
      <div className="cart-drawer-content">
        <header className="cart-drawer-heading"><h2 id="cart-drawer-title">Votre panier <span className="cart-drawer-count" aria-label={`${itemCount} article${itemCount > 1 ? "s" : ""}`} aria-live="polite">{itemCount}</span></h2><button type="button" className="cart-drawer-close" aria-label="Fermer le panier" onClick={closeCartDrawer} autoFocus><X /></button></header>
        <div className="cart-drawer-body">
          {cart.length > 0 ? <>
            <div className="cart-drawer-shipping"><p><Truck />Livraison offerte</p></div>
            <div className="cart-drawer-success" role="status"><Check />Produit ajouté à votre panier</div>
            <div className="cart-drawer-items">
              {cart.map(item => <article key={item.id} className="cart-drawer-item">
                  <div className="cart-drawer-image"><Image src={item.image ?? "/photos/product-hero-square.webp"} alt={item.name} fill sizes="(max-width: 599px) 84px, 104px" className="object-cover" /></div>
                  <div className="cart-drawer-item-info"><div className="cart-drawer-item-heading"><h3>{item.name}</h3><div className="cart-drawer-item-prices"><strong>{euros(item.price)}</strong></div></div>
                    <div className="cart-drawer-item-actions"><div className="cart-drawer-quantity"><button type="button" aria-label={`Diminuer la quantité de ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus /></button><span aria-label="Quantité" aria-live="polite">{item.quantity}</span><button type="button" aria-label={`Augmenter la quantité de ${item.name}`} onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.quantity >= MAX_CART_QUANTITY}><Plus /></button></div><button type="button" className="cart-drawer-remove" aria-label={`Supprimer ${item.name}`} onClick={() => removeFromCart(item.id)}><Trash2 /></button></div>

                  </div>
                </article>)}
            </div>
          </> : <div className="cart-drawer-empty"><ShoppingBag /><p>Votre panier est vide.</p><span>Un peu de douceur vous attend.</span></div>}
        </div>
        <footer className="cart-drawer-footer">
          <div className="mb-3 text-center"><CustomerRating onClick={closeCartDrawer} /></div>
          {cart.length > 0 && <>

            <div className="cart-drawer-summary-line"><span>Sous-total</span><span aria-live="polite">{euros(subtotal)}</span></div>

            <div className="cart-drawer-summary-line"><span>Livraison</span><span>Offerte</span></div>
            <div className="cart-drawer-total"><span>Total · {itemCount} article{itemCount > 1 ? "s" : ""}</span><strong aria-live="polite">{euros(subtotal)}</strong></div>
            <button type="button" className="cart-drawer-checkout" disabled={!checkoutUrl || checkoutPending} onClick={() => startCheckout(checkoutUrl)}><LockKeyhole />Paiement sécurisé<ArrowRight /></button>
            {!checkoutUrl && <p className="cart-drawer-secure">Retirez les articles indisponibles pour continuer.</p>}
            <p className="cart-drawer-secure"><LockKeyhole />Paiement sécurisé</p>
          </>}
          <button type="button" className="cart-drawer-continue" onClick={closeCartDrawer}>Continuer mes achats</button>
        </footer>
      </div>
    </dialog>
  );
}
