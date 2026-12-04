const SHOPIFY_ORIGIN = "https://paiement.princessbloom.fr";
const BELT_PRODUCT_ID = "princessbloom-ceinture";
const BELT_VARIANT_ID = "60488255504709";
const BELT_PRICE = 39.99;
const MAX_CART_QUANTITY = 20;

function isValidQuantity(quantity) {
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= MAX_CART_QUANTITY;
}

function getShopifyCheckoutUrl(cart, promoCode = "") {
  if (cart.length !== 1 || cart[0].id !== BELT_PRODUCT_ID || !isValidQuantity(cart[0].quantity)) return null;

  const url = new URL(`/cart/${BELT_VARIANT_ID}:${cart[0].quantity}`, SHOPIFY_ORIGIN);
  const code = promoCode.trim();
  if (code) url.searchParams.set("discount", code);
  return url.toString();
}

module.exports = { BELT_PRODUCT_ID, BELT_PRICE, MAX_CART_QUANTITY, isValidQuantity, getShopifyCheckoutUrl };
